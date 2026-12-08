import Sidebar from '../components/Sidebar.jsx';
import Player from '../components/Player.jsx';
import Header from '../components/Header.jsx';
import PlaylistCard from '../components/PlaylistCard.jsx';
import { playListData } from '../mockData.js';

function Home() {
  return (
    <div className="h-screen bg-black text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-zinc-900 rounded-lg m-2 p-2 overflow-y-auto">
          <Header />

          <h2 className="text-2xl font-bold mb-6">Boa tarde</h2>
          <p className="text-zinc-400">Seus álbuns serão exibidos aqui!</p>

          <div className="flex flex-wrap gap-6">
            {playListData.map(playlist => (
              <PlaylistCard
                key={playlist.id}
                title={playlist.title}
                description={playlist.description}
                imgURL={playlist.coverUrl}
              />
            ))}
          </div>
        </main>
      </div>
      <Player />
    </div>
  );
}

export default Home;