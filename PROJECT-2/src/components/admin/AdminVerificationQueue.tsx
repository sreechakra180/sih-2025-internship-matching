import React, { useState } from 'react';
  import { DocumentText, CheckCircle, XCircle } from 'lucide-react';

  interface Company {
    id: number;
    name: string;
    verificationStatus: {
      gst: 'pending' | 'verified' | 'rejected';
      incorporation: 'pending' | 'verified' | 'rejected';
      pan: 'pending' | 'verified' | 'rejected';
    };
  }

  const AdminVerificationQueue: React.FC = () => {
    const [companies, setCompanies] = useState<Company[]>([
      {
        id: 1,
        name: 'Acme Corp',
        verificationStatus: { gst: 'pending', incorporation: 'pending', pan: 'pending' }
      },
      {
        id: 2,
        name: 'Beta Solutions',
        verificationStatus: { gst: 'verified', incorporation: 'pending', pan: 'verified' }
      },
      {
        id: 3,
        name: 'Gamma Industries',
        verificationStatus: { gst: 'rejected', incorporation: 'pending', pan: 'pending' }
      }
    ]);

    const handleVerifyCompany = (companyId: number, documentType: string, status: 'verified' | 'rejected') => {
      setCompanies(prev => prev.map(c => 
        c.id === companyId ? { ...c, verificationStatus: { ...c.verificationStatus, [documentType]: status } } : c
      ));
    };

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Company Verification Queue</h2>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="p-2 text-left">Company Name</th>
                  <th className="p-2 text-left">GST</th>
                  <th className="p-2 text-left">Incorporation</th>
                  <th className="p-2 text-left">PAN</th>
                </tr>
              </thead>
              <tbody>
                {companies.map((company) => (
                  <tr key={company.id}>
                    <td className="p-2">{company.name}</td>
                    <td className="p-2">
                      <VerificationStatus 
                        status={company.verificationStatus.gst} 
                        onVerify={() => handleVerifyCompany(company.id, 'gst', 'verified')} 
                        onReject={() => handleVerifyCompany(company.id, 'gst', 'rejected')} 
                      />
                    </td>
                    <td className="p-2">
                      <VerificationStatus 
                        status={company.verificationStatus.incorporation} 
                        onVerify={() => handleVerifyCompany(company.id, 'incorporation', 'verified')} 
                        onReject={() => handleVerifyCompany(company.id, 'incorporation', 'rejected')} 
                      />
                    </td>
                    <td className="p-2">
                      <VerificationStatus 
                        status={company.verificationStatus.pan} 
                        onVerify={() => handleVerifyCompany(company.id, 'pan', 'verified')} 
                        onReject={() => handleVerifyCompany(company.id, 'pan', 'rejected')} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  interface VerificationStatusProps {
    status: 'pending' | 'verified' | 'rejected';
    onVerify: () => void;
    onReject: () => void;
  }

  const VerificationStatus: React.FC<VerificationStatusProps> = ({ status, onVerify, onReject }) => {
    return (
      <div>
        {status === 'pending' ? (
          <div className="flex space-x-2">
            <button onClick={onVerify} className="px-2 py-1 bg-green-500 text-white rounded">Verify</button>
            <button onClick={onReject} className="px-2 py-1 bg-red-500 text-white rounded">Reject</button>
          </div>
        ) : status === 'verified' ? (
          <CheckCircle className="h-5 w-5 text-green-600" />
        ) : (
          <XCircle className="h-5 w-5 text-red-600" />
        )}
      </div>
    );
  };

  export default AdminVerificationQueue;
