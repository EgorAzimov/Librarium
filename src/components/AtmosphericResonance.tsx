import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';
import { NoiseSynth, AutoFilter } from 'tone';
import { themes } from '../constants';

// Shader for "Heat Distortion" / "Atmospheric" effects
const getAtmosphericShader = () => ({
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uColor1: { value: new THREE.Color('#1a1a2e') },
    uColor2: { value: new THREE.Color('#16213e') },
    uIntensity: { value: 0.5 },
    uSpeed: { value: 1.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform float uIntensity;
    uniform float uSpeed;
    varying vec2 vUv;

    void main() {
      vec2 uv = vUv;
      float t = uTime * uSpeed;
      
      float noise = sin(uv.x * 10.0 + t) * cos(uv.y * 10.0 - t) * 0.5 + 0.5;
      noise += sin(uv.x * 20.0 - t * 1.5) * cos(uv.y * 15.0 + t * 0.8) * 0.25;
      
      vec3 color = mix(uColor1, uColor2, noise * uIntensity);
      
      float dist = distance(uv, vec2(0.5));
      color *= 1.0 - dist * 0.5;
      
      gl_FragColor = vec4(color, 1.0);
    }
  `
});

interface BackgroundProps {
  theme: any;
  typingSpeed: number;
}

const Background = ({ theme, typingSpeed }: BackgroundProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();
  
  const shader = useMemo(() => getAtmosphericShader(), []);

  const uniforms = useMemo(() => {
    if (!theme) return null;
    return {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uColor1: { value: new THREE.Color(theme.color1 || '#000000') },
      uColor2: { value: new THREE.Color(theme.color2 || '#111111') },
      uIntensity: { value: theme.intensity || 0.5 },
      uSpeed: { value: theme.speed || 1.0 },
    };
  }, [theme, size]);

  useFrame((state) => {
    if (meshRef.current && uniforms) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      if (material.uniforms && material.uniforms.uTime) {
        material.uniforms.uTime.value = state.clock.getElapsedTime();
        material.uniforms.uSpeed.value = (theme.speed || 1.0) * (1.0 + typingSpeed * 2.0);
      }
    }
  });

  if (!uniforms) return null;

  return (
    <Plane args={[2, 2]} ref={meshRef}>
      <shaderMaterial
        key={theme.id}
        uniforms={uniforms}
        vertexShader={shader.vertexShader}
        fragmentShader={shader.fragmentShader}
        transparent
      />
    </Plane>
  );
};

interface AtmosphericResonanceProps {
  activeThemeId: string;
  typingSpeed: number; // 0 to 1
}

export default function AtmosphericResonance({ activeThemeId, typingSpeed }: AtmosphericResonanceProps) {
  const activeTheme = useMemo(() => themes.find(t => t.id === activeThemeId) || themes[0], [activeThemeId]);
  const synth = useRef<NoiseSynth | null>(null);
  const filter = useRef<AutoFilter | null>(null);

  useEffect(() => {
    // Initialize procedural audio
    filter.current = new AutoFilter("4n").start();
    synth.current = new NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 1, decay: 2, sustain: 0.5, release: 3 }
    }).connect(filter.current).toDestination();
    
    synth.current.volume.value = -30; // Start quiet

    return () => {
      synth.current?.dispose();
      filter.current?.dispose();
    };
  }, []);

  useEffect(() => {
    if (synth.current && filter.current) {
      // Adjust audio based on theme and typing speed
      const baseVol = activeTheme.intensity ? -35 + activeTheme.intensity * 10 : -35;
      synth.current.volume.rampTo(baseVol + typingSpeed * 10, 0.5);
      
      // Change noise type based on theme audio property
      if (activeTheme.audio === 'fire' || activeTheme.audio === 'industrial' || activeTheme.audio === 'blood') {
        synth.current.noise.type = 'brown';
      } else if (activeTheme.audio === 'mist' || activeTheme.audio === 'ice' || activeTheme.audio === 'clean') {
        synth.current.noise.type = 'white';
      } else {
        synth.current.noise.type = 'pink';
      }

      if (typingSpeed > 0.1) {
        synth.current.triggerAttack();
      } else {
        synth.current.triggerRelease();
      }
    }
  }, [typingSpeed, activeTheme]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Background theme={activeTheme} typingSpeed={typingSpeed} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10 pointer-events-none" />
    </div>
  );
}
