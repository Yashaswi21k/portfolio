import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, skills } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

type CyberCityProps = {
  activeSection: string;
  onNodeFocus: (node: { title: string; detail: string; type: string } | null) => void;
};

type NodeMeta = {
  title: string;
  detail: string;
  type: string;
};

const cameraStates: Record<string, { position: [number, number, number]; target: [number, number, number] }> = {
  command: { position: [12, 15, 24], target: [0, 3, 0] },
  systems: { position: [-18, 10, 13], target: [-4, 3, -2] },
  projects: { position: [4, 8, 10], target: [1, 2, -3] },
  agents: { position: [17, 12, -8], target: [3, 5, -3] },
  career: { position: [0, 24, 7], target: [0, 1, 0] },
};

export function CyberCity({ activeSection, onNodeFocus }: CyberCityProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetRef = useRef(new THREE.Vector3(0, 3, 0));

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030406, 0.045);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(47, window.innerWidth / window.innerHeight, 0.1, 120);
    camera.position.set(...cameraStates.command.position);
    cameraRef.current = camera;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(10, 10);
    const interactive: THREE.Mesh[] = [];
    const nodeMeta = new Map<string, NodeMeta>();

    const city = new THREE.Group();
    scene.add(city);

    const ambient = new THREE.AmbientLight(0x4a6672, 0.75);
    scene.add(ambient);

    const redLight = new THREE.PointLight(0xff1b35, 120, 42);
    redLight.position.set(-8, 8, 6);
    scene.add(redLight);

    const cyanLight = new THREE.PointLight(0x47f3ff, 82, 48);
    cyanLight.position.set(10, 12, -8);
    scene.add(cyanLight);

    const floorGeo = new THREE.PlaneGeometry(52, 52, 44, 44);
    const floorMat = new THREE.MeshBasicMaterial({ color: 0x051116, wireframe: true, transparent: true, opacity: 0.28 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.04;
    city.add(floor);

    const towerMat = new THREE.MeshStandardMaterial({
      color: 0x11171d,
      emissive: 0x081a20,
      metalness: 0.75,
      roughness: 0.38,
    });
    const redMat = new THREE.MeshStandardMaterial({
      color: 0x3b0710,
      emissive: 0xff1731,
      emissiveIntensity: 0.75,
      metalness: 0.55,
      roughness: 0.2,
    });
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0x07333a,
      emissive: 0x36f4ff,
      emissiveIntensity: 0.42,
      metalness: 0.7,
      roughness: 0.25,
    });

    const buildingPositions: THREE.Vector3[] = [];
    for (let x = -18; x <= 18; x += 4) {
      for (let z = -18; z <= 18; z += 4) {
        if (Math.abs(x) < 3 && Math.abs(z) < 3) continue;
        const heightSeed = Math.abs(Math.sin(x * 0.67 + z * 1.17));
        const height = 1.8 + heightSeed * 8 + (Math.abs(x + z) % 3);
        const width = 1.15 + (heightSeed % 0.4);
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, width), towerMat.clone());
        mesh.position.set(x + Math.sin(z) * 0.35, height / 2, z + Math.cos(x) * 0.35);
        mesh.userData.phase = heightSeed * Math.PI;
        city.add(mesh);
        buildingPositions.push(mesh.position.clone());

        if ((x + z) % 8 === 0) {
          const crown = new THREE.Mesh(new THREE.BoxGeometry(width * 1.12, 0.09, width * 1.12), redMat.clone());
          crown.position.set(mesh.position.x, height + 0.08, mesh.position.z);
          city.add(crown);
        }
      }
    }

    const centralCore = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 2.1, 12, 7), redMat);
    centralCore.position.set(0, 6, 0);
    centralCore.name = 'core';
    city.add(centralCore);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(4.8, 0.035, 8, 84),
      new THREE.MeshBasicMaterial({ color: 0xff1d38, transparent: true, opacity: 0.74 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.18;
    city.add(ring);

    const beamGroup = new THREE.Group();
    city.add(beamGroup);
    const beamMat = new THREE.LineBasicMaterial({ color: 0x4af6ff, transparent: true, opacity: 0.36 });
    buildingPositions.slice(0, 38).forEach((pos, index) => {
      if (index % 3 !== 0) return;
      const peer = buildingPositions[(index * 5 + 7) % buildingPositions.length];
      const points = [new THREE.Vector3(pos.x, pos.y + 1, pos.z), new THREE.Vector3(peer.x, peer.y + 1, peer.z)];
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), beamMat);
      beamGroup.add(line);
    });

    const packetMat = new THREE.MeshBasicMaterial({ color: 0x9affff });
    const packets = Array.from({ length: 34 }, (_, index) => {
      const packet = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), packetMat);
      packet.userData.orbit = 4 + (index % 9) * 1.7;
      packet.userData.speed = 0.22 + (index % 5) * 0.035;
      packet.userData.offset = index * 0.74;
      packet.position.y = 0.65 + (index % 6) * 0.85;
      city.add(packet);
      return packet;
    });

    const droneMat = new THREE.MeshBasicMaterial({ color: 0xff2c44 });
    const drones = Array.from({ length: 8 }, (_, index) => {
      const drone = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), droneMat);
      drone.userData.radius = 6 + index * 1.4;
      drone.userData.speed = 0.18 + index * 0.018;
      drone.userData.offset = index * 0.9;
      city.add(drone);
      return drone;
    });

    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xff2741 });
    const skillMat = new THREE.MeshBasicMaterial({ color: 0x42f8ff });
    [...projects, ...skills].forEach((item, index) => {
      const angle = (index / (projects.length + skills.length)) * Math.PI * 2;
      const radius = index < projects.length ? 10.5 : 15.5;
      const node = new THREE.Mesh(new THREE.IcosahedronGeometry(index < projects.length ? 0.38 : 0.28), index < projects.length ? nodeMat : skillMat);
      node.position.set(Math.cos(angle) * radius, 1.4 + (index % 4) * 0.65, Math.sin(angle) * radius);
      node.name = `node-${index}`;
      nodeMeta.set(node.name, {
        title: item.title,
        detail: 'objective' in item ? item.businessValue : item.items.join(', '),
        type: index < projects.length ? 'mission-project' : 'skill-system',
      });
      interactive.push(node);
      city.add(node);
    });

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onClick = () => {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(interactive)[0];
      if (!hit) return;
      const meta = nodeMeta.get(hit.object.name);
      if (meta) onNodeFocus(meta);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('click', onClick);

    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', resize);

    const scrollTweens = Object.entries(cameraStates).map(([id, state]) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        scrub: 1.15,
        onUpdate: (self) => {
          const ease = self.progress;
          camera.position.lerp(new THREE.Vector3(...state.position), ease * 0.04);
          targetRef.current.lerp(new THREE.Vector3(...state.target), ease * 0.05);
        },
      }),
    );

    let frame = 0;
    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      frame += 1;

      city.rotation.y = Math.sin(elapsed * 0.08) * 0.04;
      ring.rotation.z = elapsed * 0.25;
      centralCore.scale.y = 1 + Math.sin(elapsed * 2.1) * 0.015;
      beamGroup.children.forEach((line, index) => {
        (line as THREE.Line).material = beamMat;
        beamMat.opacity = 0.28 + Math.sin(elapsed * 2 + index) * 0.08;
      });

      packets.forEach((packet) => {
        const angle = elapsed * packet.userData.speed + packet.userData.offset;
        packet.position.x = Math.cos(angle) * packet.userData.orbit;
        packet.position.z = Math.sin(angle * 1.17) * packet.userData.orbit;
      });

      drones.forEach((drone) => {
        const angle = elapsed * drone.userData.speed + drone.userData.offset;
        drone.position.set(Math.cos(angle) * drone.userData.radius, 5 + Math.sin(angle * 2) * 2.2, Math.sin(angle) * drone.userData.radius);
        drone.rotation.y += 0.025;
      });

      interactive.forEach((node, index) => {
        node.rotation.x += 0.012;
        node.rotation.y += 0.018;
        const scale = 1 + Math.sin(elapsed * 2.5 + index) * 0.12;
        node.scale.setScalar(scale);
      });

      if (frame % 4 === 0) {
        raycaster.setFromCamera(pointer, camera);
        const hit = raycaster.intersectObjects(interactive)[0];
        const meta = hit ? nodeMeta.get(hit.object.name) : null;
        if (meta) onNodeFocus(meta);
      }

      camera.lookAt(targetRef.current);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
      scrollTweens.forEach((trigger) => trigger.kill());
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, [onNodeFocus]);

  useEffect(() => {
    const camera = cameraRef.current;
    const state = cameraStates[activeSection];
    if (!camera || !state) return;

    gsap.to(camera.position, {
      x: state.position[0],
      y: state.position[1],
      z: state.position[2],
      duration: 1.4,
      ease: 'power3.out',
    });
    gsap.to(targetRef.current, {
      x: state.target[0],
      y: state.target[1],
      z: state.target[2],
      duration: 1.4,
      ease: 'power3.out',
    });
  }, [activeSection]);

  return <div className="city-canvas" ref={mountRef} aria-hidden="true" />;
}
