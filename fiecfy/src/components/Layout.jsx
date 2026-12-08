import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import NowPlaying from './NowPlaying';
import Player from './Player';

export default function Layout({ children }) {
  return (
    <div className="h-screen bg-bg text-ink flex flex-col px-2">
      <Header />
      <div className="flex flex-1 gap-2 overflow-hidden">
        <Sidebar />
        <main className="flex-1 min-w-0 bg-surface rounded-2xl p-4 md:p-6 overflow-y-auto">
          {children ?? <Outlet />}
        </main>
        <NowPlaying />
      </div>
      <Player />
    </div>
  );
}