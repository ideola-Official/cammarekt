import { useState } from 'react';
import { ChevronLeft, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface ProjectWriteProps {
  onBack: () => void;
}

type WriteType = 'project' | 'worker';

export default function ProjectWrite({ onBack }: ProjectWriteProps) {
  const [writeType, setWriteType] = useState<WriteType>('project');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [budget, setBudget] = useState('');
  const [duration, setDuration] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');

  const handleSubmit = () => {
    // Mock submit
    onBack();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-200">
        <button onClick={onBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1>{writeType === 'project' ? '외주 등록' : '작업자 등록'}</h1>
        <Button
          onClick={handleSubmit}
          variant="ghost"
          className="text-orange-500"
          disabled={!title || !category}
        >
          등록
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Type Selection */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-2">
            <button
              onClick={() => setWriteType('project')}
              className={`flex-1 py-2 rounded-lg ${
                writeType === 'project'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              외주 등록
            </button>
            <button
              onClick={() => setWriteType('worker')}
              className={`flex-1 py-2 rounded-lg ${
                writeType === 'worker'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              작업자 등록
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {writeType === 'project' 
              ? '외주 프로젝트를 등록하고 작업자를 찾아보세요'
              : '본인의 재능을 등록하고 프로젝트를 수주하세요'}
          </p>
        </div>

        {/* Form */}
        <div className="p-4 space-y-4">
          {/* Category */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              카테고리 <span className="text-red-500">*</span>
            </label>
            <button className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg">
              <span className={category ? 'text-gray-900' : 'text-gray-400'}>
                {category || '카테고리 선택'}
              </span>
              <ChevronDown className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              제목 <span className="text-red-500">*</span>
            </label>
            <Input
              placeholder={writeType === 'project' ? '프로젝트 제목을 입력하세요' : '제공할 수 있는 서비스를 입력하세요'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              {writeType === 'project' ? '예산' : '희망 단가'}
            </label>
            <Input
              type="text"
              placeholder="예: 50,000원 ~ 100,000원"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>

          {/* Duration */}
          {writeType === 'project' && (
            <div>
              <label className="block text-sm mb-2 text-gray-700">작업 기간</label>
              <Input
                type="text"
                placeholder="예: 1주일, 2주일"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          )}

          {/* Skills */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              {writeType === 'project' ? '필요 기술' : '보유 기술'}
            </label>
            <Input
              type="text"
              placeholder="예: 포토샵, 일러스트레이터 (쉼표로 구분)"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
            {skills && (
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.split(',').map((skill, i) => (
                  <span key={i} className="px-2 py-1 bg-orange-100 text-orange-600 rounded text-sm">
                    {skill.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              상세 설명 <span className="text-red-500">*</span>
            </label>
            <Textarea
              placeholder={
                writeType === 'project'
                  ? `프로젝트에 대한 자세한 설명을 작성해주세요.

• 프로젝트 목적
• 구체적인 요구사항
• 레퍼런스 (있다면)
• 기타 참고사항`
                  : `제공 가능한 서비스에 대해 자세히 설명해주세요.

• 전문 분야
• 경력 및 경험
• 작업 가능 범위
• 포트폴리오 링크 (있다면)`
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[250px] resize-none"
            />
          </div>

          {/* Portfolio (Worker only) */}
          {writeType === 'worker' && (
            <div>
              <label className="block text-sm mb-2 text-gray-700">포트폴리오</label>
              <Input
                type="url"
                placeholder="포트폴리오 링크 (선택사항)"
              />
            </div>
          )}

          {/* Deadline (Project only) */}
          {writeType === 'project' && (
            <div>
              <label className="block text-sm mb-2 text-gray-700">모집 마감일</label>
              <Input
                type="date"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          )}

          {/* Additional Info */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm mb-2">📌 등록 전 확인사항</h4>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>• 학생 인증이 완료된 계정만 등록 가능합니다</li>
              <li>• 허위 정보 등록 시 이용이 제한될 수 있습니다</li>
              <li>• 상세한 설명을 작성할수록 좋은 매칭률을 보입니다</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
