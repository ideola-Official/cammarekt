import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface EmailVerificationProps {
  onVerified: () => void;
}

export default function EmailVerification({ onVerified }: EmailVerificationProps) {
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);

  const handleSendCode = () => {
    if (email.includes('@') && email.includes('.ac.kr')) {
      setIsCodeSent(true);
    }
  };

  const handleVerify = () => {
    if (verificationCode.length === 6) {
      onVerified();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto p-6">
      <div className="flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-orange-100 rounded-full mb-4">
            <Mail className="w-10 h-10 text-orange-500" />
          </div>
          <h1 className="text-2xl mb-2">캠마켓</h1>
          <p className="text-gray-600">대학생 전용 플랫폼</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm mb-2 text-gray-700">학교 이메일</label>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="example@university.ac.kr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isCodeSent}
                className="flex-1"
              />
              {!isCodeSent && (
                <Button onClick={handleSendCode} className="bg-orange-500 hover:bg-orange-600">
                  인증번호 발송
                </Button>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">학교 이메일(.ac.kr)로 인증해주세요</p>
          </div>

          {isCodeSent && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-green-700">인증번호가 발송되었습니다</span>
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">인증번호</label>
                <Input
                  type="text"
                  placeholder="6자리 인증번호 입력"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                />
              </div>

              <Button 
                onClick={handleVerify} 
                className="w-full bg-orange-500 hover:bg-orange-600"
                disabled={verificationCode.length !== 6}
              >
                인증 완료
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="text-center text-xs text-gray-500">
        <p>캠마켓은 대학생만 이용할 수 있습니다</p>
        <p className="mt-1">학교 이메일 인증이 필요합니다</p>
      </div>
    </div>
  );
}
