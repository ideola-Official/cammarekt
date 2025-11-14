import { useState } from 'react';
import { Home, Briefcase, Users, User } from 'lucide-react';
import ResaleHome from './components/ResaleHome';
import ProjectHome from './components/ProjectHome';
import Community from './components/Community';
import MyPage from './components/MyPage';
import EmailVerification from './components/EmailVerification';

type TabType = 'resale' | 'project' | 'community' | 'mypage';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('resale');
  const [isVerified, setIsVerified] = useState(false);

  if (!isVerified) {
    return <EmailVerification onVerified={() => setIsVerified(true)} />;
  }

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {currentTab === 'resale' && <ResaleHome />}
        {currentTab === 'project' && <ProjectHome />}
        {currentTab === 'community' && <Community />}
        {currentTab === 'mypage' && <MyPage />}
      </div>

      {/* Bottom Navigation */}
      <nav className="border-t border-gray-200 bg-white">
        <div className="flex justify-around items-center h-16">
          <button
            onClick={() => setCurrentTab('resale')}
            className="flex flex-col items-center justify-center flex-1 h-full"
          >
            <Home className={`w-6 h-6 ${currentTab === 'resale' ? 'text-orange-500' : 'text-gray-400'}`} />
            <span className={`text-xs mt-1 ${currentTab === 'resale' ? 'text-orange-500' : 'text-gray-600'}`}>
              홈
            </span>
          </button>
          <button
            onClick={() => setCurrentTab('project')}
            className="flex flex-col items-center justify-center flex-1 h-full"
          >
            <Briefcase className={`w-6 h-6 ${currentTab === 'project' ? 'text-orange-500' : 'text-gray-400'}`} />
            <span className={`text-xs mt-1 ${currentTab === 'project' ? 'text-orange-500' : 'text-gray-600'}`}>
              외주
            </span>
          </button>
          <button
            onClick={() => setCurrentTab('community')}
            className="flex flex-col items-center justify-center flex-1 h-full"
          >
            <Users className={`w-6 h-6 ${currentTab === 'community' ? 'text-orange-500' : 'text-gray-400'}`} />
            <span className={`text-xs mt-1 ${currentTab === 'community' ? 'text-orange-500' : 'text-gray-600'}`}>
              커뮤니티
            </span>
          </button>
          <button
            onClick={() => setCurrentTab('mypage')}
            className="flex flex-col items-center justify-center flex-1 h-full"
          >
            <User className={`w-6 h-6 ${currentTab === 'mypage' ? 'text-orange-500' : 'text-gray-400'}`} />
            <span className={`text-xs mt-1 ${currentTab === 'mypage' ? 'text-orange-500' : 'text-gray-600'}`}>
              내 정보
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
}
