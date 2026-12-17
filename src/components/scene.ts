import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Small articulated diorama. Actors face local +X, with feet on the XZ plane.
export function makeDiorama(canvas: HTMLCanvasElement, slug: string) {
  const city = ["surabaya-1945", "palembang-1947"].includes(slug),
    early = ["majapahit", "kediri", "gowa-tallo"].includes(slug);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(34, 1, 0.08, 60);
  const sand = city ? 0xa3907a : 0xb29565;
  scene.background = new T.Color(0xf8d7a0);
  scene.fog = new T.FogExp2(0xecc693, 0.077);
  const sun = new T.DirectionalLight(0xffdfb4, 2.65);
  sun.position.set(-5, 7, -3);
  scene.add(new T.HemisphereLight(0xffecd4, 0xc8a379, 1.65), sun);
  const V = T.Vector3;
  const { sin, cos, PI } = Math;
  const rand = (n: number) => 0.5 + 0.5 * sin(n * 43.248 + sin(n * 9.27) * 212);
  const materials = new Map<number, T.MeshStandardMaterial>();
  function matte(color: number) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({ color, roughness: 1, flatShading: true }),
      );
    return materials.get(color)!;
  }
  const cube = new T.BoxGeometry(),
    ball = new T.SphereGeometry(1, 12, 9),
    tube = new T.CylinderGeometry(0.84, 1, 1, 9);
  function shape(
    parent: T.Object3D,
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const m = new T.Mesh(g, matte(c));
    parent.add(m);
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    return m;
  }
  const scenery = new T.Group();
  const box = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: number,
  ) => shape(scenery, cube, c, x, y, z, w, h, d);
  box(0, -0.16, 0, 85, 0.31, 80, sand);
  for (let i = 0; i < 16; i++) {
    const hill = shape(
      scenery,
      ball,
      i % 2 ? 0x645f45 : 0x5e644b,
      i * 3 - 20,
      -2,
      -17 - rand(i) * 6,
      6,
      4 + rand(i + 4) * 7,
      7,
    );
    hill.rotation.z = sin(i) * 0.4;
  }
  const tile = 0x823d26;
  for (let i = -3; i <= 3; i++) {
    const x = i * 4.1,
      z = -7 - rand(i) * 3;
    if (city) {
      const h = 3 + rand(i * 2) * 3;
      box(x, h / 2, z, 4, h, 3, 0xc7ac81);
      box(x, h, z, 4.24, 0.16, 3.3, 0xe6ce9d);
      box(x, h + 0.3, z, 3.8, 0.6, 2.8, tile);
      for (let row = 0; row < 2; row++)
        for (let j = -1; j < 2; j++) {
          box(
            x + j * 1.14,
            h * 0.48 * row + 0.94,
            z + 1.51,
            0.63,
            1.61,
            0.1,
            0x403935,
          );
          box(
            x + j * 1.14,
            h * 0.48 * row + 1.8,
            z + 1.6,
            0.8,
            0.1,
            0.26,
            0xf1cf97,
          );
        }
      for (let j = -1; j <= 1; j++)
        box(x + j * 1.16 - 0.52, h / 2, z + 1.55, 0.13, h, 0.19, 0xe5ce9e);
    } else {
      const h = i % 2 === 0 ? 5 : 3;
      for (let j = 0; j < h; j++) {
        box(
          x,
          0.5 + j * 0.81,
          z,
          3 - j * 0.47,
          0.93,
          3 - j * 0.47,
          early ? tile : 0x53493b,
        );
        box(
          x,
          0.86 + j * 0.81,
          z,
          3.2 - j * 0.46,
          0.18,
          3.2 - j * 0.46,
          0x513729,
        );
      }
      box(x, 1, z + 1.38, 0.89, 2, 0.28, 0x35251c);
    }
  }
  // Peripheral vegetation and scattered stones are batched by material.
  for (let i = 0; i < 13; i++) {
    const x = (i % 2 ? 1 : -1) * (2.9 + rand(i) * 7),
      z = -1 - rand(i + 3) * 10,
      h = 2.9 + rand(i + 2) * 4;
    shape(scenery, tube, 0x60422e, x, h * 0.5, z, 0.12, h, 0.12);
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4;
      const leaf = shape(
        scenery,
        ball,
        j % 2 ? 0x475334 : 0x65652d,
        x + cos(a) * 0.93,
        h + 0.3 * sin(j * 2),
        z + sin(a) * 0.93,
        1.18,
        0.1,
        0.35,
      );
      leaf.rotation.order = "YXZ";
      leaf.rotation.y = -a;
      leaf.rotation.z = 0.47 * sin(j * 2) - 0.24;
    }
  }
  for (let i = 0; i < 330; i++) {
    const x = rand(i) * 19 - 9,
      z = rand(i + 20) * 10 - 7,
      s = 0.025 + rand(i + 11) * 0.1;
    box(x, 0, z, s, s * 0.68, s * 1.3, i % 2 ? 0x76654c : 0xd0b98b).rotation.y =
      i;
  }
  const batches = new Map<T.Material, T.BufferGeometry[]>();
  scenery.children.forEach((o) => {
    const m = o as T.Mesh<T.BufferGeometry, T.Material>;
    m.updateMatrix();
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrix);
    const batch = batches.get(m.material) ?? [];
    batch.push(g);
    batches.set(m.material, batch);
  });
  batches.forEach((parts, mat) => {
    scene.add(new T.Mesh(mergeGeometries(parts), mat));
    parts.forEach((p) => p.dispose());
  });
  const disc = new T.CircleGeometry(1, 22);
  const shade = new T.MeshBasicMaterial({
    color: 0x372518,
    transparent: true,
    opacity: 0.27,
    depthWrite: false,
  });
  const up = new V(0, 1, 0);
  function actor(dir: number, dx: number, z: number, offset: number) {
    const root = new T.Group();
    scene.add(root);
    root.rotation.y = dir < 0 ? PI : 0;
    const shirt =
      dir === 1 ? (early ? 0x86351d : 0xc9ae7d) : early ? 0x384348 : 0x55553d;
    const skin = dir === 1 ? 0x9b5835 : 0x875031,
      cloth = dir === 1 ? 0x432c23 : 0x34302b,
      band = dir === 1 ? 0xa32414 : 0x25241e;
    const part = (
      g: T.BufferGeometry,
      c: number,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
    ) => shape(root, g, c, x, y, z, w, h, d);
    const shadow = new T.Mesh(disc, shade);
    root.add(shadow);
    shadow.rotation.x = -PI / 2;
    shadow.position.set(0.21, 0.006, 0.1);
    shadow.scale.set(0.77, 0.29, 1);
    const chest = part(tube, shirt, 0, 0, 0, 0.168, 0.47, 0.238);
    const waist = part(tube, cloth, 0, 0, 0, 0.16, 0.18, 0.19);
    const belt = part(tube, band, 0, 0, 0, 0.177, 0.08, 0.199);
    const head = new T.Group();
    root.add(head);
    shape(head, ball, skin, 0, 0, 0, 0.128, 0.158, 0.119);
    shape(head, ball, 0x251b16, -0.019, 0.061, 0, 0.134, 0.124, 0.13);
    shape(head, ball, skin, 0.118, -0.018, 0, 0.038, 0.032, 0.025);
    shape(head, tube, band, 0, 0.061, 0, 0.155, 0.06, 0.148);
    if (dir === 1 || early)
      shape(
        head,
        cube,
        band,
        -0.15,
        0.025,
        -0.01,
        0.14,
        0.055,
        0.05,
      ).rotation.z = 0.65;
    else shape(head, ball, 0x424332, -0.004, 0.11, 0, 0.17, 0.105, 0.16);
    for (const s of [-1, 1])
      shape(head, ball, 0x201509, 0.105, 0.007, 0.059 * s, 0.013, 0.009, 0.014);
    const neck = part(tube, skin, 0, 0, 0, 0.082, 0.19, 0.082);
    const collar = part(
      tube,
      early ? 0xd09448 : cloth,
      0,
      0,
      0,
      0.126,
      0.05,
      0.126,
    );
    const sash = part(
      tube,
      early ? 0xb98a48 : 0x443520,
      0,
      0,
      0,
      0.174,
      0.08,
      0.242,
    );
    const buckle = part(cube, 0xcd974c, 0, 0, 0, 0.032, 0.063, 0.079);
    for (const side of [-1, 1])
      shape(head, ball, skin, -0.018, -0.01, 0.113 * side, 0.024, 0.036, 0.018);
    if (early)
      shape(head, ball, 0x2c1a14, -0.079, 0.173, 0, 0.081, 0.077, 0.081);
    const limbs = [-1, 1].map((s) => ({
      s,
      thigh: part(tube, cloth, 0, 0, 0, 0.104, 1, 0.109),
      shin: part(tube, cloth, 0, 0, 0, 0.08, 1, 0.083),
      shoe: part(ball, 0x221c18, 0, 0, 0, 0.14, 0.062, 0.07),
      sleeve: part(tube, shirt, 0, 0, 0, 0.094, 1, 0.09),
      arm: part(tube, skin, 0, 0, 0, 0.067, 1, 0.064),
      hand: part(ball, skin, 0, 0, 0, 0.078, 0.085, 0.071),
    }));
    function connect(m: T.Mesh, a: T.Vector3, b: T.Vector3) {
      const axis = b.clone().sub(a);
      m.position.lerpVectors(a, b, 0.5);
      m.scale.y = axis.length() + 0.055;
      m.quaternion.setFromUnitVectors(up, axis.normalize());
    }
    // Solve two linked segments in the plane through the target and bend hint.
    function joint(a: T.Vector3, b: T.Vector3, hint: T.Vector3, len: number) {
      const axis = b.clone().sub(a),
        dist = axis.length();
      axis.normalize();
      hint.addScaledVector(axis, -hint.dot(axis)).normalize();
      return a
        .clone()
        .lerp(b, 0.5)
        .addScaledVector(
          hint,
          Math.sqrt(Math.max(0, len * len - dist * dist * 0.25)),
        );
    }
    return (t: number) => {
      const tempo =
        (t + offset) * (2.5 + offset * 0.18) + 0.55 * sin(t * 2.3 + offset);
      const q = tempo + (dir < 0 ? PI : 0);
      const pulse = (angle: number) => Math.pow(Math.max(0, cos(angle)), 6);
      const hit = pulse(q),
        recoil = pulse(q - PI - 0.32),
        guard = pulse(q - PI);
      const sway = sin(q * 0.5),
        move = 0.14 * hit - 0.105 * recoil;
      const pivot = 0.23 * sin(tempo * 0.53);
      const distance = 0.72 - 0.055 * cos(2 * q) + 0.12 * sin(tempo) ** 2;
      root.rotation.y = (dir < 0 ? PI : 0) + pivot;
      root.position.set(
        dx - dir * distance * cos(pivot) + 0.19 * sin(tempo * 0.7),
        0,
        z + dir * distance * sin(pivot),
      );
      const hip = new V(move, 0.823 + 0.036 * sin(q * 2) - 0.07 * recoil, 0);
      const shoulder = hip
        .clone()
        .add(
          new V(0.092 + 0.105 * hit - 0.23 * recoil, 0.46 - 0.04 * hit, 0.01),
        );
      waist.position.copy(hip);
      belt.position.copy(hip).y += 0.098;
      connect(chest, shoulder, hip.clone().add(new V(0, 0.08, 0)));
      chest.scale.z = 0.24;
      sash.position.copy(chest.position);
      sash.quaternion.copy(chest.quaternion);
      sash.rotateX(0.54 * dir);
      buckle.position.copy(belt.position).x += 0.165;
      collar.position.copy(shoulder);
      neck.position.copy(shoulder).y += 0.047;
      head.position
        .copy(shoulder)
        .add(new V(0.035 - 0.055 * recoil, 0.22 - 0.038 * guard, 0));
      head.rotation.z = -0.12 + 0.44 * recoil;
      for (const { s, thigh, shin, shoe, sleeve, arm, hand } of limbs) {
        const foot = new V(
          s * 0.31 + 0.048 * sin(q + s),
          0.075 + 0.033 * Math.max(0, s * sin(q)),
          s * 0.139,
        );
        const h = hip.clone().add(new V(0, 0, 0.103 * s));
        const knee = joint(h, foot, new V(1, 0, 0.2 * s), 0.438);
        connect(thigh, knee, h);
        connect(shin, foot, knee);
        shoe.position.copy(foot);
        shoe.position.x += 0.056;
        shoe.position.y -= 0.021;
        const attack = s === (cos(q * 0.5) > 0 ? 1 : -1) ? hit : 0;
        const sh = shoulder
          .clone()
          .add(new V(0.073 * s * sway, -0.048, 0.184 * s));
        const fist = sh
          .clone()
          .add(
            new V(
              0.285 + attack * 0.324 + 0.015 * s,
              0.106 + 0.115 * guard - 0.087 * attack,
              s * (-0.055 - 0.105 * attack),
            ),
          );
        const elbow = joint(sh, fist, new V(-0.2, -1, 0.65 * s), 0.327);
        connect(sleeve, elbow, sh);
        connect(arm, fist, elbow);
        hand.position.copy(fist);
      }
    };
  }
  const actors = [
    [-0.1, 0, 0],
    [-2.7, -2.6, 1.3],
    [2.4, -3.3, 0.5],
    [0.2, -5, 2.4],
    [-5, -4, 0.8],
    [5, -2, 1.9],
  ].flatMap(([x, z, t]) => [actor(1, x, z, t), actor(-1, x, z, t)]);
  const cloud = document.createElement("canvas");
  cloud.width = cloud.height = 96;
  const ctx = cloud.getContext("2d")!,
    grad = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
  grad.addColorStop(0, "#fff");
  grad.addColorStop(1, "#fff0");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 96, 96);
  const texture = new T.CanvasTexture(cloud);
  const dust = Array.from({ length: 48 }, (_, i) => {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: texture,
        color: i < 26 ? 0x574335 : 0xfad495,
        depthWrite: false,
        transparent: true,
      }),
    );
    scene.add(sprite);
    return (t: number) => {
      const k = (rand(i) + t * (i < 26 ? 0.1 : 0.36)) % 1;
      const size = i < 26 ? 2 + k * 3 : 0.4 + k;
      sprite.scale.setScalar(size);
      sprite.position.set(
        i < 26 ? (i % 2 ? 3 : -3) + sin(i) * 1.25 + k : rand(i) * 6 - 3 + k,
        i < 26 ? 1 + k * 6 : k * 0.66,
        i < 26 ? -6 : sin(i) * 1.6,
      );
      sprite.material.opacity = sin(k * PI) * (i < 26 ? 0.54 : 0.31);
    };
  });
  let t = 0.12,
    angle = 0,
    frame = 0,
    playing = false,
    last = 0;
  function draw() {
    const orbit = angle + 0.22 * sin(t * 0.68),
      radius = 4.5 + 0.26 * cos(t * 1.2);
    camera.position.set(
      radius * sin(orbit),
      1.12 + 0.24 * sin(t * 1.5),
      radius * cos(orbit),
    );
    camera.lookAt(0, 1, 0);
    actors.forEach((move) => move(t));
    dust.forEach((move) => move(t));
    renderer.render(scene, camera);
  }
  const resize = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(1.65, window.devicePixelRatio));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  });
  resize.observe(canvas);
  function loop(now: number) {
    if (!playing) return;
    if (now - last >= 32) {
      t += Math.min(0.07, (now - last) / 1000);
      last = now;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }
  return {
    turn(delta: number) {
      angle = T.MathUtils.clamp(angle + delta, -0.84, 0.84);
      draw();
    },
    play(value: boolean) {
      playing = value;
      cancelAnimationFrame(frame);
      if (value) {
        last = performance.now();
        frame = requestAnimationFrame(loop);
      }
    },
    dispose() {
      playing = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      scene.traverse((o) => {
        if (o instanceof T.Mesh) o.geometry.dispose();
        if (o instanceof T.Sprite) o.material.dispose();
      });
      materials.forEach((m) => m.dispose());
      shade.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}
