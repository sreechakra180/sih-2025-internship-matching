import React, { useState } from 'react';
  import { DocumentText, CheckCircle, XCircle, User, VideoCamera, Mail, Link } from 'lucide-react';

  interface CompanyVerificationProps {
    companyId: number;
  }

  const CompanyVerification: React.FC<CompanyVerificationProps> = ({ companyId }) => {
    const [verificationStatus, setVerificationStatus] = useState<{
      gst: 'pending' | 'verified' | 'rejected';
      incorporation: 'pending' | 'verified' | 'rejected';
      pan: 'pending' | 'verified' | 'rejected';
      videoKyc: 'pending' | 'verified' | 'rejected';
      email: 'pending' | 'verified' | 'rejected';
      linkedin: 'pending' | 'verified' | 'rejected';
    }>({
      gst: 'pending',
      incorporation: 'pending',
      pan: 'pending',
      videoKyc: 'pending',
      email: 'pending',
      linkedin: 'pending'
    });

    const handleDocumentUpload = (documentType: string) => {
      // Simulate document upload and verification
      setVerificationStatus(prev => ({ ...prev, [documentType]: 'verified' }));
    };

    const handleVideoKyc = () => {
      // Simulate video KYC verification
      setVerificationStatus(prev => ({ ...prev, videoKyc: 'verified' }));
    };

    const handleEmailVerification = () => {
      // Simulate email verification
      setVerificationStatus(prev => ({ ...prev, email: 'verified' }));
    };

    const handleLinkedInConnect = () => {
      // Simulate LinkedIn connection and verification
      setVerificationStatus(prev => ({ ...prev, linkedin: 'verified' }));
    };

    const overallStatus = Object.values(verificationStatus).every(status => status === 'verified') ? 'verified' : 'pending';

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Company Verification</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Verification Status</h3>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              overallStatus === 'verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {overallStatus === 'verified' ? 'Verified' : 'Pending'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Document Verification */}
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Documents</h4>
              <div className="space-y-4">
                <VerificationItem 
                  icon={<DocumentText className="h-5 w-5" />} 
                  title="GST Certificate" 
                  status={verificationStatus.gst} 
                  onUpload={() => handleDocumentUpload('gst')} 
                />
                <VerificationItem 
                  icon={<DocumentText className="h-5 w-5" />} 
                  title="Incorporation Certificate" 
                  status={verificationStatus.incorporation} 
                  onUpload={() => handleDocumentUpload('incorporation')} 
                />
                <VerificationItem 
                  icon={<DocumentText className="h-5 w-5" />} 
                  title="PAN Card" 
                  status={verificationStatus.pan} 
                  onUpload={() => handleDocumentUpload('pan')} 
                />
              </div>
            </div>

            {/* Representative Verification */}
            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Representative</h4>
              <div className="space-y-4">
                <VerificationItem 
                  icon={<VideoCamera className="h-5 w-5" />} 
                  title="Video KYC" 
                  status={verificationStatus.videoKyc} 
                  onUpload={handleVideoKyc} 
                />
                <VerificationItem 
                  icon={<Mail className="h-5 w-5" />} 
                  title="Email Verification" 
                  status={verificationStatus.email} 
                  onUpload={handleEmailVerification} 
                />
                <VerificationItem 
                  icon={<Link className="h-5 w-5" />} 
                  title="LinkedIn Profile" 
                  status={verificationStatus.linkedin} 
                  onUpload={handleLinkedInConnect} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  interface VerificationItemProps {
    icon: JSX.Element;
    title: string;
    status: 'pending' | 'verified' | 'rejected';
    onUpload: () => void;
  }

  const VerificationItem: React.FC<VerificationItemProps> = ({ icon, title, status, onUpload }) => {
    return (
      <div className="flex items-center space-x-4">
        {icon}
        <div>
          <span className="font-medium text-gray-900">{title}</span>
          <span className={`text-sm ${
            status === 'verified' ? 'text-green-600' :
            status === 'rejected' ? 'text-red-600' : 'text-gray-600'
          }`}>
            {status === 'verified' ? 'Verified' : status === 'rejected' ? 'Rejected' : 'Pending'}
          </span>
        </div>
        {status === 'pending' && (
          <button onClick={onUpload} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Upload
          </button>
        )}
      </div>
    );
  };

  export default CompanyVerification;
