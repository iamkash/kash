import {
  ACESFilmicToneMapping, DirectionalLight, HemisphereLight, OrthographicCamera,
  Scene, WebGLRenderer, Mesh, MeshBasicMaterial, SphereGeometry, Vector3,
  type Object3D
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

export function mountSculpture(host: HTMLElement): () => void {
  const canvas = host.querySelector("canvas");
  const controls = host.parentElement?.querySelector<HTMLElement>(".workflow-controls");
  const buttons = Array.from(controls?.querySelectorAll<HTMLButtonElement>("button") ?? []);
  const stageStops = [.13, .48, .88];
  const context = canvas?.getContext("webgl2", { alpha: true, antialias: true });
  if (!canvas || !context) return () => {};

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const scene = new Scene();
  const halfWidth = 3.8;
  const camera = new OrthographicCamera(-halfWidth, halfWidth, halfWidth, -halfWidth, .1, 40);
  const initialYaw = Math.atan2(2.9, 8.3);
  const scrollPose = { progress: 0 };
  const view = { progress: 0 };
  const radius = Math.hypot(2.9, 8.3);
  const fill = new HemisphereLight(0xbacaf0, 0x41382f, 2);
  const key = new DirectionalLight(0xffdfb1, 2.65);
  const rim = new DirectionalLight(0x9ebcff, 1.75);
  key.position.set(-3, 5, 4);
  rim.position.set(4, 2, 2);
  scene.add(fill, key, rim);
  let stopped = false;
  let ready = false;
  let animation: gsap.core.Tween | undefined;
  let selection: gsap.core.Tween | undefined;
  let manual = false;
  let activeStage = -1;
  const overlays: Object3D[] = [];
  const explodedParts: { object: Object3D; origin: Vector3; offset: Vector3; start: number; end: number }[] = [];
  const pulses = Array.from({ length: 5 }, () => {
    const pulse = new Mesh(new SphereGeometry(.038, 12, 8), new MeshBasicMaterial({ color: 0x91e4ff }));
    pulse.visible = false;
    scene.add(pulse);
    return pulse;
  });

  function ease(start: number, end: number, value: number) {
    const t = Math.max(0, Math.min(1, (value - start) / (end - start)));
    return t * t * (3 - 2 * t);
  }

  function opening(start: number, end: number, value: number) {
    return ease(start, start + .085, value) * (1 - ease(end - .12, end, value));
  }

  function disposeMeshes(group: Object3D) {
    group.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => material.dispose());
    });
  }

  function render() {
    if (stopped || !ready) return;
    const { progress } = view;
    const yaw = initialYaw - .58 * progress;
    camera.position.set(Math.sin(yaw) * radius, 5.5 - .6 * progress, Math.cos(yaw) * radius);
    camera.lookAt(0, .74 + opening(0, 1, progress) * .23, 0);
    for (const { object, origin, offset, start, end } of explodedParts) {
      object.position.copy(origin).addScaledVector(offset, opening(start, end, progress));
    }
    const stage = progress < .34 ? 0 : progress < .65 ? 1 : 2;
    if (stage !== activeStage) {
      activeStage = stage;
      host.dataset.stage = String(stage);
      buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === stage)));
    }
    overlays.forEach((overlay, index) => { overlay.visible = index === stage; });
    pulses.forEach((pulse, index) => {
      const travel = (progress - .12 - index * .034) / .72;
      pulse.visible = travel > 0 && travel < 1;
      pulse.position.set(-2.52 + 4.65 * travel, .26 + .20 * Math.sin(travel * Math.PI), .93);
      pulse.material.color.setHex(travel > .44 && travel < .57 ? 0xffd586 : 0x91e4ff);
    });
    renderer.render(scene, camera);
    host.classList.add("is-live");
  }

  const resize = new ResizeObserver(() => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const { clientWidth, clientHeight } = host;
    if (!clientWidth || !clientHeight) return;
    const aspect = clientWidth / clientHeight;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfWidth / aspect;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(clientWidth, clientHeight, false);
    render();
  });

  function selectStage(event: MouseEvent) {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-workflow-step]");
    if (!button || !ready) return;
    const progress = stageStops[Number(button.dataset.workflowStep)];
    if (progress === undefined) return;
    manual = true;
    selection?.kill();
    selection = gsap.to(view, { progress, duration: .65, ease: "power2.inOut", onUpdate: render });
  }

  function contextLost(event: Event) {
    event.preventDefault();
    stop();
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    animation?.scrollTrigger?.kill();
    animation?.kill();
    selection?.kill();
    if (controls) {
      controls.hidden = true;
      controls.removeEventListener("click", selectStage);
    }
    resize.disconnect();
    canvas?.removeEventListener("webglcontextlost", contextLost);
    host.classList.remove("is-live");
    delete host.dataset.stage;
    disposeMeshes(scene);
    renderer.dispose();
  }

  canvas.addEventListener("webglcontextlost", contextLost);
  resize.observe(host);
  new GLTFLoader().loadAsync("/assets/transformations/workflow.glb").then(({ scene: model }) => {
    if (stopped) {
      disposeMeshes(model);
      return;
    }
    for (const name of ["Evidence_overlay", "Analysis_overlay", "Decision_overlay"]) {
      const overlay = model.getObjectByName(name);
      if (overlay) overlays.push(overlay);
    }
    function addPart(name: string, offset: Vector3, start: number, end: number) {
      const object = model.getObjectByName(name);
      if (object) explodedParts.push({ object, offset, start, end, origin: object.position.clone() });
    }

    addPart("Pump_cover", new Vector3(-.46, 1.22, -.45), .19, .76);
    addPart("Impeller", new Vector3(.30, .78, -.81), .28, .74);
    addPart("Shaft_assembly", new Vector3(.67, .40, -.66), .34, .79);

    scene.add(model);
    ready = true;
    gsap.registerPlugin(ScrollTrigger);
    if (controls) {
      controls.hidden = false;
      controls.addEventListener("click", selectStage);
    }
    animation = gsap.to(scrollPose, {
      progress: 1, ease: "none",
      onUpdate() {
        if (manual) return;
        view.progress = scrollPose.progress;
        render();
      },
      scrollTrigger: {
        trigger: host, start: "top 74%", end: "bottom 37%", scrub: .45,
        onUpdate() {
          manual = false;
          selection?.kill();
        }
      }
    });
    render();
  }).catch(stop);
  return stop;
}
