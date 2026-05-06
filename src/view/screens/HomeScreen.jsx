import { PROJECT_META } from '../../data/projectMeta.js';
import { getMigrationStatus } from '../../logic/engine/migrationStatus.js';
import { useGameFrameUrl } from '../../logic/hooks/useGameFrameUrl.js';
import { GameFrame } from '../components/GameFrame.jsx';

export function HomeScreen() {
  const gameUrl = useGameFrameUrl();
  const status = getMigrationStatus();

  return (
    <main className="app-shell">
      <header className="header">
        <h1>{PROJECT_META.name}</h1>
        <p>Web build is ready. Original single-file gameplay is preserved.</p>
        <p>
          Architecture foundation: {status.dataLayer && status.engineLayer && status.hookLayer && status.viewLayer ? 'Ready' : 'Pending'}
        </p>
      </header>
      <section className="content">
        <GameFrame src={gameUrl} />
      </section>
    </main>
  );
}
