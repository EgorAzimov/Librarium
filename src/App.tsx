import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile } from './types';
import Auth from './components/Auth';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Editor from './components/Editor';
import EditBay from './components/EditBay';
import ProductionHub from './components/ProductionHub';
import CodexForge from './components/CodexForge';
import Settings from './components/Settings';
import MuseAI from './components/MuseAI';
import WorldHub from './components/WorldHub';
import LegalVault from './components/LegalVault';
import ReaderPortal from './components/ReaderPortal';
import ConlangTool from './components/ConlangTool';
import GenealogyBuilder from './components/GenealogyTool';
import ContractsTool from './components/ContractsTool';
import PiracyMonitor from './components/PiracyMonitor';
import BetaTools from './components/BetaTools';
import InteractiveAddons from './components/InteractiveAddons';
import FormatForge from './components/FormatForge';
import Documentation from './components/Documentation';
import Library3D from './components/Library3D';
import StoryGraph from './components/StoryGraph';
import StoryBranches from './components/StoryBranches';
import MarketOptimizer from './components/MarketOptimizer';
import KnowledgeSphere from './components/KnowledgeSphere';
import RightsVault from './components/RightsVault';
import LibronBrowser from './components/LibronBrowser';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeModule, setActiveModule] = useState('dashboard');
  const [activeProject, setActiveProject] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setProfile(userDoc.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            uid: user.uid,
            displayName: user.displayName || 'Аноним',
            email: user.email || '',
            photoURL: user.photoURL || '',
            role: 'author'
          };
          await setDoc(doc(db, 'users', user.uid), newProfile);
          setProfile(newProfile);
        }
        setUser(user);
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#f5f5f0]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5A5A40]"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return <Dashboard onSelectProject={(id) => { setActiveProject(id); setActiveModule('editor'); }} />;
      case 'editor':
        return <Editor projectId={activeProject} />;
      case 'muse':
        return <MuseAI projectId={activeProject} />;
      case 'world-hub':
        return <WorldHub projectId={activeProject} />;
      case 'conlang':
        return <ConlangTool />;
      case 'genealogy':
        return <GenealogyBuilder projectId={activeProject} />;
      case 'edit-bay':
        return <EditBay projectId={activeProject} />;
      case 'production':
        return <ProductionHub projectId={activeProject} />;
      case 'format-forge':
        return <FormatForge />;
      case 'library3d':
        return <Library3D />;
      case 'story-graph':
        return <StoryGraph />;
      case 'story-branches':
        return <StoryBranches />;
      case 'market-optimizer':
        return <MarketOptimizer />;
      case 'knowledge-sphere':
        return <KnowledgeSphere />;
      case 'rights-vault':
        return <RightsVault />;
      case 'libron':
        return <LibronBrowser projectId={activeProject} />;
      case 'legal-vault':
        return <LegalVault projectId={activeProject} />;
      case 'contracts':
        return <ContractsTool />;
      case 'piracy':
        return <PiracyMonitor />;
      case 'reader-portal':
        return <ReaderPortal projectId={activeProject} />;
      case 'beta-tools':
        return <BetaTools />;
      case 'interactive':
        return <InteractiveAddons />;
      case 'codex-forge':
        return <CodexForge projectId={activeProject} />;
      case 'settings':
        return <Settings profile={profile} />;
      case 'documentation':
        return <Documentation />;
      default:
        return <Dashboard onSelectProject={(id) => { setActiveProject(id); setActiveModule('editor'); }} />;
    }
  };

  return (
    <Layout 
      activeModule={activeModule} 
      setActiveModule={setActiveModule} 
      profile={profile}
      activeProject={activeProject}
    >
      {renderModule()}
    </Layout>
  );
}
