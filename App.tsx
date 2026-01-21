
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import InfracaoCard from './components/InfracaoCard';
import { DADOS_INFRACAO } from './constants';
import { Gravidade } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGravidade, setFilterGravidade] = useState<string>('');

  const isSearching = useMemo(() => {
    return searchTerm.trim().length > 0 || filterGravidade !== '';
  }, [searchTerm, filterGravidade]);

  const filteredInfracoes = useMemo(() => {
    if (!isSearching) {
      return [];
    }

    return DADOS_INFRACAO.filter((inf) => {
      const search = searchTerm.toLowerCase();
      const matchesText = 
        inf.descricao.toLowerCase().includes(search) ||
        inf.codigo.toLowerCase().includes(search) ||
        inf.artigo.toLowerCase().includes(search) ||
        inf.tipificacao.toLowerCase().includes(search);

      const matchesGravidade = filterGravidade === '' || inf.gravidade === filterGravidade;

      return matchesText && matchesGravidade;
    });
  }, [searchTerm, filterGravidade, isSearching]);

  const limparBusca = () => {
    setSearchTerm('');
    setFilterGravidade('');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col font-sans relative overflow-x-hidden w-full">
      <style>{`
        @keyframes jump {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.1); }
        }
        .animate-jump {
          animation: jump 1.5s ease-in-out infinite;
        }
        html, body {
          max-width: 100%;
          overflow-x: hidden;
          width: 100%;
        }
        input:focus {
          font-size: 16px !important;
        }
      `}</style>

      {/* Background Image */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2070&auto=format&fit=crop")',
            filter: 'blur(2px) brightness(0.6) grayscale(0.2)',
            transform: 'scale(1.05)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a1a]/70 via-transparent to-[#0f172a]/90" />
      </div>

      {!isSearching && <Header />}

      <main className="relative z-10 flex-1 w-full mx-auto flex flex-col overflow-x-hidden">
        
        {/* Search Section */}
        <div className="max-w-4xl w-full mx-auto p-4 sm:p-6 pb-0">
          <div className={`sticky ${isSearching ? 'top-4' : 'top-[84px]'} z-40 bg-slate-900/95 backdrop-blur-md p-4 rounded-xl shadow-2xl mb-8 border border-white/20 transition-all duration-300`}>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-red-500">
                    <i className="fas fa-search"></i>
                  </span>
                  <input
                    type="text"
                    placeholder="Pesquisar infração ou artigo..."
                    className="w-full pl-12 pr-4 py-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-red-600 focus:ring-0 transition-all outline-none font-bold shadow-inner uppercase text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <button
                  onClick={limparBusca}
                  className="bg-red-700 hover:bg-red-600 text-white font-black py-4 px-6 rounded-xl transition-all uppercase text-xs flex items-center justify-center gap-2 border border-white/10 shadow-lg active:scale-95 whitespace-nowrap"
                >
                  <i className="fas fa-trash-can"></i> LIMPAR BUSCA
                </button>
              </div>
              <select
                className="w-full px-4 py-4 bg-slate-800 border-2 border-slate-700 rounded-xl text-white focus:border-red-600 outline-none font-black text-xs uppercase cursor-pointer"
                value={filterGravidade}
                onChange={(e) => setFilterGravidade(e.target.value)}
              >
                <option value="">FILTRAR GRAVIDADE</option>
                <option value={Gravidade.GRAVISSIMO}>🔴 GRAVÍSSIMO</option>
                <option value={Gravidade.GRAVE}>🟠 GRAVE</option>
                <option value={Gravidade.MEDIA}>🟡 MÉDIA</option>
                <option value={Gravidade.LEVE}>🔵 LEVE</option>
              </select>
            </div>
            
            <div className="mt-3 flex justify-between items-center px-1">
               <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">SISTEMA ATIVO</span>
               </div>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                  TOTAL: {DADOS_INFRACAO.length} INFRAÇÕES MAPEADAS
               </span>
            </div>
          </div>
        </div>

        {/* Results Area */}
        <section className="space-y-2 pb-32 px-4 sm:px-6 w-full max-w-4xl mx-auto overflow-x-hidden">
          {filteredInfracoes.length > 0 ? (
            <>
              <div className="w-full mx-auto px-2 mb-4 flex items-center justify-between border-b border-red-600/30 pb-2">
                <h2 className="text-white text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
                   <i className="fas fa-bolt text-yellow-400"></i>
                   Resultados
                </h2>
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded">
                  {filteredInfracoes.length} ENCONTRADOS
                </span>
              </div>
              
              <div className="flex flex-col gap-4 w-full">
                {filteredInfracoes.map((inf, idx) => (
                  <InfracaoCard key={`${inf.codigo}-${idx}`} infracao={inf} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 sm:py-32 w-full text-center px-4">
              <div className="relative mb-6">
                <i className="fas fa-motorcycle text-7xl sm:text-9xl text-white opacity-20"></i>
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="flex flex-col items-center justify-center animate-jump">
                     <div className="w-12 h-12 sm:w-16 sm:h-16 bg-red-600/20 rounded-full flex items-center justify-center animate-ping absolute"></div>
                     <div className="w-10 h-10 sm:w-14 sm:h-14 bg-red-600 rounded-full flex items-center justify-center relative shadow-[0_0_20px_rgba(220,38,38,0.8)] border-2 border-white/30">
                        <i className="fas fa-magnifying-glass text-lg sm:text-xl text-white"></i>
                     </div>
                   </div>
                </div>
              </div>
              <p className="text-xl font-black uppercase tracking-widest text-white">Consulta Pendente</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-red-500 mt-4 bg-red-600/10 px-4 py-1.5 rounded-full border border-red-600/20 max-w-xs mx-auto">
                Insira a infração, artigo, enquadramento ou palavra chave para pesquisa no banco de dados
              </p>
            </div>
          )}
        </section>

        {/* Bottom Legend */}
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t-2 border-red-600 p-4 flex justify-center gap-2 sm:gap-3 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] z-50 overflow-x-hidden">
          {[
            { color: 'bg-red-600', pts: '7' },
            { color: 'bg-orange-600', pts: '5' },
            { color: 'bg-yellow-600', pts: '4' },
            { color: 'bg-blue-600', pts: '3' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 bg-slate-800 px-3 py-2 rounded border border-white/10">
              <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
              <span className="text-[9px] font-black text-white uppercase whitespace-nowrap">{item.pts} PTS</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
