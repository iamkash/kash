const art = document.querySelector(".hero-art");
const canvas = art.querySelector("canvas");
const motionPreference = window.matchMedia("(prefers-reduced-motion: no-preference)");

function openLinkedDetails() {
  const linked = document.getElementById(location.hash.slice(1));
  if (linked instanceof HTMLDetailsElement) linked.open = true;
}

openLinkedDetails();
window.addEventListener("hashchange", openLinkedDetails);

function prepareSculpture(motion) {
  const observer = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting || !motionPreference.matches) return;
    observer.disconnect();
    motionPreference.removeEventListener("change", watchPreference);

    try {
      const runtime = await import("./vendor/portfolio-3d.js");
      mountSculpture(runtime, motion);
    } catch (error) {
      console.warn("The 3D sculpture could not load. The poster is still available.", error);
    }
  });

  function watchPreference() {
    if (motionPreference.matches) observer.observe(art);
    else observer.unobserve(art);
  }

  motionPreference.addEventListener("change", watchPreference);
  watchPreference();
}

function mountSculpture({
  ACESFilmicToneMapping, DirectionalLight, Group, HemisphereLight,
  OrthographicCamera, Scene, WebGLRenderer, GLTFLoader
}, { gsap }) {
  const media = gsap.matchMedia();
  media.add({
    motion: "(prefers-reduced-motion: no-preference)",
    pointer: "(pointer: fine) and (hover: hover)"
  }, ({ conditions }) => {
    if (!conditions.motion) return;

    const listeners = new AbortController();
    const listenerOptions = { signal: listeners.signal };
    const scene = new Scene();
    const tilt = new Group();
    scene.add(tilt);

    // Match the orthographic projection and target in sculpture.blend.
    const camera = new OrthographicCamera(-2.225, 2.225, 2.225, -2.225, .1, 40);
    const cameraPose = { yaw: Math.atan2(4.2, 6.5), height: 3.1, zoom: 1 };
    const radius = Math.hypot(4.2, 6.5);
    let renderer;
    let model;
    let ready = false;
    let visible = true;
    let frame = 0;
    let scrollTween;
    let pointerTween;

    function render() {
      frame = 0;
      if (!renderer || !ready || !visible || document.hidden) return;
      camera.position.set(Math.sin(cameraPose.yaw) * radius, cameraPose.height, Math.cos(cameraPose.yaw) * radius);
      camera.zoom = cameraPose.zoom;
      camera.updateProjectionMatrix();
      camera.lookAt(0, .15, 0);
      renderer.render(scene, camera);
      art.classList.add("is-live");
    }

    function requestRender() {
      if (!frame && ready && visible && !document.hidden) frame = requestAnimationFrame(render);
    }

    function resize() {
      const { clientWidth: width, clientHeight: height } = art;
      renderer.setPixelRatio(Math.min(devicePixelRatio, conditions.pointer ? 1.5 : 1.25));
      renderer.setSize(width, height, false);
      requestRender();
    }

    function disposeModel(asset) {
      asset.traverse((object) => {
        if (!object.isMesh) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      requestRender();
    });

    function stop() {
      if (listeners.signal.aborted) return;
      ready = false;
      listeners.abort();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
      pointerTween?.kill();
      art.classList.remove("is-live");
      if (model) disposeModel(model);
      renderer?.dispose();
    }

    async function start() {
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
      if (!context) return;

      renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
      renderer.toneMapping = ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      scene.add(new HemisphereLight(0xbacaf0, 0x41382f, 2));

      for (const [color, intensity, position] of [
        [0xffdfb1, 2.65, [-3, 5, 4]],
        [0x9ebcff, 1.75, [4, 2, 2]],
        [0xc3d5ff, 2.4, [1, 4, -4]]
      ]) {
        const light = new DirectionalLight(color, intensity);
        light.position.set(...position);
        scene.add(light);
      }

      canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        stop();
      }, listenerOptions);

      const result = await new GLTFLoader().loadAsync(new URL("../assets/hero/sculpture.glb", import.meta.url).href);
      if (listeners.signal.aborted) {
        disposeModel(result.scene);
        return;
      }

      model = result.scene;
      tilt.add(model);

      scrollTween = gsap.to(cameraPose, {
        yaw: cameraPose.yaw + Math.PI * 22 / 180,
        height: 2.45,
        zoom: 1.12,
        ease: "none",
        onUpdate: requestRender,
        scrollTrigger: {
          trigger: art,
          start: "top 75%",
          end: "bottom top",
          scrub: .35
        }
      });

      if (conditions.pointer) {
        function move(x, y) {
          pointerTween?.kill();
          pointerTween = gsap.to(tilt.rotation, {
            x, y, duration: .4, ease: "power2.out", onUpdate: requestRender
          });
        }

        art.addEventListener("pointermove", (event) => {
          const bounds = art.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - .5;
          const y = (event.clientY - bounds.top) / bounds.height - .5;
          move(y * .085, x * .085);
        }, listenerOptions);
        art.addEventListener("pointerleave", () => move(0, 0), listenerOptions);
      }

      document.addEventListener("visibilitychange", requestRender, listenerOptions);
      ready = true;
      resize();
      resizeObserver.observe(art);
      visibilityObserver.observe(art);
    }

    start().catch((error) => {
      stop();
      console.warn("The 3D sculpture could not render. The poster is still available.", error);
    });
    return stop;
  });
}

function mountPageMotion({ gsap, ScrollTrigger }) {
  gsap.registerPlugin(ScrollTrigger);
  const hero = document.querySelector("#home");
  const portrait = hero.querySelector(".hero-portrait picture");
  const portraitImage = portrait.querySelector("img");
  const career = document.querySelector(".career-list");
  const interview = document.querySelector(".featured-story");
  const interviewFigure = interview.querySelector(".story-image");
  const interviewImage = interviewFigure.querySelector("img");
  const media = gsap.matchMedia();

  media.add("(prefers-reduced-motion: no-preference)", () => {
    // Text and actions start visible so delayed animation never blocks reading.
    if (scrollY < 8 && !location.hash) {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(hero.querySelectorAll(".hero-name-line"), { yPercent: 15, duration: .85, stagger: .1 }, 0)
        .from(portraitImage, { scale: 1.075, duration: 1.15 }, 0)
        .from(hero.querySelector(".hero-summary"), { y: 10, duration: .62 }, .14);
    }

    gsap.to(".reading-progress", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true }
    });

    gsap.to(career, {
      "--career-progress": 1,
      ease: "none",
      scrollTrigger: { trigger: career, start: "top 66%", end: "bottom 64%", scrub: .35 }
    });

    const milestones = career.querySelectorAll(".career-row");
    for (const row of milestones) {
      ScrollTrigger.create({
        trigger: row,
        start: "top 66%",
        end: "bottom 66%",
        toggleClass: "is-current"
      });
    }

    gsap.fromTo(interviewImage, { yPercent: -3, scale: 1.12 }, {
      yPercent: 3,
      scale: 1.12,
      ease: "none",
      scrollTrigger: { trigger: interviewFigure, start: "top bottom", end: "bottom top", scrub: .45 }
    });

    const storyCopy = interview.querySelector(".story-copy");
    gsap.from(storyCopy, {
      y: 20,
      duration: .8,
      ease: "power3.out",
      scrollTrigger: { trigger: storyCopy, start: "top 88%", once: true }
    });

    return () => milestones.forEach((row) => row.classList.remove("is-current"));
  });

  media.add("(min-width: 681px) and (prefers-reduced-motion: no-preference)", () => {
    gsap.to(portrait, {
      yPercent: 8,
      scale: 1.09,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: .45 }
    });
  });
}

async function startPortfolio() {
  try {
    const motion = await import("./vendor/portfolio-motion.js");
    mountPageMotion(motion);
    prepareSculpture(motion);
  } catch (error) {
    console.warn("Portfolio motion could not load.", error);
  }
}

requestAnimationFrame(() => requestAnimationFrame(startPortfolio));
