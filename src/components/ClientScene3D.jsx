import { useEffect, useState } from 'react';

export function ClientScene3D({ activeProject, onHoverDay }) {
  const [SceneComponent, setSceneComponent] = useState(null);

  useEffect(() => {
    let mounted = true;
    import('./Scene3D').then((mod) => {
      if (mounted) {
        setSceneComponent(() => mod.Scene3D);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  if (!SceneComponent) {
    return <div className="canvas-container" aria-hidden="true" />;
  }

  return <SceneComponent activeProject={activeProject} onHoverDay={onHoverDay} />;
}
