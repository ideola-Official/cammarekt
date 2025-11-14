import { useState } from 'react';
import { ChevronLeft, X, Camera, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface ResaleWriteProps {
  onBack: () => void;
}

export default function ResaleWrite({ onBack }: ResaleWriteProps) {
  const [postType, setPostType] = useState<'resale' | 'group'>('resale');
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [targetCount, setTargetCount] = useState('');
  const [images, setImages] = useState<string[]>([]);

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
        <h1>글쓰기</h1>
        <Button
          onClick={handleSubmit}
          variant="ghost"
          className="text-orange-500"
          disabled={!title || !price}
        >
          완료
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Type Selection */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-2">
            <button
              onClick={() => setPostType('resale')}
              className={`flex-1 py-2 rounded-lg ${
                postType === 'resale'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              리셀
            </button>
            <button
              onClick={() => setPostType('group')}
              className={`flex-1 py-2 rounded-lg ${
                postType === 'group'
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              공동구매
            </button>
          </div>
        </div>

        {/* Image Upload */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex gap-2 overflow-x-auto">
            <button className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
              <Camera className="w-6 h-6 text-gray-400 mb-1" />
              <span className="text-xs text-gray-500">{images.length}/10</span>
            </button>
            {images.map((img, i) => (
              <div key={i} className="relative w-20 h-20 flex-shrink-0">
                <img src={img} alt="" className="w-full h-full object-cover rounded-lg" />
                <button className="absolute -top-2 -right-2 w-5 h-5 bg-gray-800 text-white rounded-full flex items-center justify-center">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="p-4 space-y-4">
          {/* Title */}
          <div>
            <Input
              placeholder="글 제목"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <button className="w-full text-left text-gray-500 py-3 border-b border-gray-200">
              카테고리 선택
            </button>
          </div>

          {/* Price */}
          <div>
            <Input
              type="text"
              placeholder="₩ 가격 (선택사항)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          {/* Group Buy Target Count */}
          {postType === 'group' && (
            <div>
              <label className="block text-sm mb-2 text-gray-700">목표 참여자 수</label>
              <Input
                type="number"
                placeholder="예: 5명"
                value={targetCount}
                onChange={(e) => setTargetCount(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">
                공동구매 목표 인원을 설정해주세요
              </p>
            </div>
          )}

          {/* Description */}
          <div>
            <Textarea
              placeholder={
                postType === 'group'
                  ? '공동구매에 대한 자세한 설명을 적어주세요.\n(예: 상품명, 가격, 배송 방법 등)'
                  : '올릴 게시글 내용을 작성해주세요.\n(판매 금지 물품은 게시가 제한될 수 있어요.)'
              }
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[200px] resize-none"
            />
          </div>

          {/* Location */}
          <button className="flex items-center gap-2 text-gray-700 py-3">
            <MapPin className="w-5 h-5" />
            <span>한남대 본캠퍼스</span>
          </button>

          {/* Options */}
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm">가격 제안받기</span>
              <input type="checkbox" className="w-5 h-5" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm">채팅으로만 거래하기</span>
              <input type="checkbox" className="w-5 h-5" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
