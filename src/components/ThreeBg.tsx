"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !containerRef.current) return;

    const container = containerRef.current;
    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let particles: THREE.Points;
    let animationFrameId: number;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const init = () => {
      // Scene
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0a0f1d, 0.0015);

      // Camera
      camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        1,
        10000
      );
      camera.position.z = 1000;

      // Particles Geometry
      const particleCount = 700;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const colorPalette = [
        new THREE.Color(0x3b82f6), // Neon Blue
        new THREE.Color(0x06b6d4), // Neon Cyan
        new THREE.Color(0x8b5cf6), // Neon Purple
      ];

      for (let i = 0; i < particleCount * 3; i += 3) {
        // Positions
        positions[i] = (Math.random() - 0.5) * 2000; // x
        positions[i + 1] = (Math.random() - 0.5) * 2000; // y
        positions[i + 2] = (Math.random() - 0.5) * 2000; // z

        // Colors
        const randomColor = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors[i] = randomColor.r;
        colors[i + 1] = randomColor.g;
        colors[i + 2] = randomColor.b;
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      // Particles Material
      // Use standard round canvas dot texture
      const canvas = document.createElement("canvas");
      canvas.width = 16;
      canvas.height = 16;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
        gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 16, 16);
      }

      const texture = new THREE.CanvasTexture(canvas);

      const material = new THREE.PointsMaterial({
        size: 8,
        map: texture,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        transparent: true,
        opacity: 0.6,
      });

      // Points mesh
      particles = new THREE.Points(geometry, material);
      scene.add(particles);

      // Renderer
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x0a0f1d, 0); // Transparent background to show theme gradient
      container.appendChild(renderer.domElement);

      // Event listeners
      document.addEventListener("mousemove", onMouseMove);
      window.addEventListener("resize", onWindowResize);
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse.targetX = (event.clientX - windowHalfX) * 0.4;
      mouse.targetY = (event.clientY - windowHalfY) * 0.4;
    };

    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse transition
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Update camera position slightly based on mouse
      camera.position.x += (mouse.x - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      // Rotate particle cloud slowly
      if (particles) {
        particles.rotation.y += 0.0008;
        particles.rotation.x += 0.0003;
      }

      renderer.render(scene, camera);
    };

    try {
      init();
      animate();
    } catch (e) {
      console.error("Three.js initialization failed:", e);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onWindowResize);
      if (renderer && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      // Clean up geometries and materials
      if (particles) {
        particles.geometry.dispose();
        (particles.material as THREE.Material).dispose();
      }
    };
  }, [isClient]);

  if (!isClient) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-20 w-full h-full pointer-events-none opacity-50 dark:opacity-40"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
