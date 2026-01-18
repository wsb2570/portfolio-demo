import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const Stars = (props) => {
  const ref = useRef();
  // 5000개의 별을 구체(Sphere) 형태로 랜덤 분포 생성
  const sphere = useMemo(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }), []);

  useFrame((state, delta) => {
    // 별들이 서서히 회전
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;

    // 마우스 인터랙션: 마우스 위치에 따라 약간의 회전 변화 추가
    const { x, y } = state.mouse;
    ref.current.rotation.x += y * 0.0005;
    ref.current.rotation.y += x * 0.0005;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const SpaceBackground = () => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars />
      </Canvas>
    </div>
  );
};

export default SpaceBackground;
