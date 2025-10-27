import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent } from '@/components/ui/card';
import { ShoppingCart, Building2, Phone, Upload, CreditCard, Store, CheckCircle, ArrowLeft, ArrowRight, FileText, MapPin, Mail, X, File } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

const VendorSignup = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    businessName: '',
    businessType: '',
    description: '',
    businessEmail: '',
    businessPhone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    bankAccountName: '',
    bankAccountNumber: '',
    bankRoutingNumber: '',
    storeName: '',
    storeDescription: '',
  });

  const [documents, setDocuments] = useState<{ type: string; file: File | null; name: string }[]>([
    { type: 'business_license', file: null, name: 'Business License' },
    { type: 'tax_id', file: null, name: 'Tax ID' },
    { type: 'identity_proof', file: null, name: 'Identity Proof' },
  ]);

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleDocumentChange = (index: number, file: File | null) => {
    const newDocuments = [...documents];
    newDocuments[index].file = file;
    setDocuments(newDocuments);
  };

  const handleRemoveDocument = (index: number) => {
    const newDocuments = [...documents];
    newDocuments[index].file = null;
    setDocuments(newDocuments);
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
        toast.error('Please fill all required fields');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
    }
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    // Validate all required fields
    if (!formData.businessName || !formData.businessType || !formData.businessEmail || !formData.businessPhone) {
      toast.error('Please fill all business information');
      return;
    }

    if (!formData.address || !formData.city || !formData.state || !formData.zipCode) {
      toast.error('Please fill all address information');
      return;
    }

    if (!formData.bankAccountName || !formData.bankAccountNumber || !formData.bankRoutingNumber) {
      toast.error('Please fill all bank details');
      return;
    }

    // Check if at least one document is uploaded
    const uploadedDocs = documents.filter(d => d.file !== null);
    if (uploadedDocs.length === 0) {
      toast.error('Please upload at least one document');
      return;
    }

    setIsLoading(true);

    try {
      const { postReqMultipart } = await import('@/Api/ApiService');

      // Create FormData for multipart request
      const formDataObj = new FormData();

      // User info
      formDataObj.append('email', formData.email);
      formDataObj.append('password', formData.password);
      formDataObj.append('firstName', formData.firstName);
      formDataObj.append('lastName', formData.lastName);
      formDataObj.append('phone', formData.phone);
      formDataObj.append('role', 'vendor');

      // Business info
      formDataObj.append('businessName', formData.businessName);
      formDataObj.append('businessType', formData.businessType);
      formDataObj.append('businessEmail', formData.businessEmail);
      formDataObj.append('businessPhone', formData.businessPhone);
      formDataObj.append('description', formData.description);

      // Address info
      formDataObj.append('address[street]', formData.address);
      formDataObj.append('address[city]', formData.city);
      formDataObj.append('address[state]', formData.state);
      formDataObj.append('address[zipCode]', formData.zipCode);
      formDataObj.append('address[country]', 'USA');

      // Bank info
      formDataObj.append('bankAccountName', formData.bankAccountName);
      formDataObj.append('bankAccountNumber', formData.bankAccountNumber);
      formDataObj.append('bankRoutingNumber', formData.bankRoutingNumber);

      // Documents
      uploadedDocs.forEach((doc, index) => {
        if (doc.file) {
          formDataObj.append(`documents[${index}][type]`, doc.type);
          formDataObj.append(`documents[${index}][file]`, doc.file);
        }
      });

      const response = await postReqMultipart('auth/signup/', formDataObj);

      if (response.status === '200' && response.user) {
        setApplicationSubmitted(true);
        toast.success('Vendor application submitted!', {
          description: 'Your application is pending approval. We will review your documents and contact you soon.',
        });
        // Redirect to vendor dashboard after 2 seconds
        setTimeout(() => {
          navigate('/vendor/dashboard');
        }, 2000);
      } else {
        throw new Error(response.message || 'Application failed');
      }
    } catch (error: any) {
      toast.error('Application failed', {
        description: error.message || 'Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (applicationSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="max-w-2xl">
          <CardContent className="p-8 text-center">
            <CheckCircle className="w-20 h-20 text-success mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-3">Application Submitted!</h2>
            <p className="text-muted-foreground mb-6">We'll review your application and get back to you soon.</p>
            <Button variant="gradient" onClick={() => navigate('/')}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardContent className="p-6">
            <h1 className="text-3xl font-bold mb-2">Become a Vendor</h1>
            <p className="text-muted-foreground mb-6">Step {currentStep} of 5</p>
            <Progress value={(currentStep / 5) * 100} className="mb-6" />

            {currentStep === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Personal Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input value={formData.firstName} onChange={(e) => handleChange('firstName', e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input value={formData.lastName} onChange={(e) => handleChange('lastName', e.target.value)} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input type="tel" value={formData.phone} onChange={(e) => handleChange('phone', e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" value={formData.password} onChange={(e) => handleChange('password', e.target.value)} required />
                </div>
                <div className="space-y-2">
                  <Label>Confirm Password</Label>
                  <Input type="password" value={formData.confirmPassword} onChange={(e) => handleChange('confirmPassword', e.target.value)} required />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Business Information</h2>
                <div className="space-y-2">
                  <Label>Business Name *</Label>
                  <Input value={formData.businessName} onChange={(e) => handleChange('businessName', e.target.value)} placeholder="Your business name" />
                </div>
                <div className="space-y-2">
                  <Label>Business Type *</Label>
                  <Select value={formData.businessType} onValueChange={(v) => handleChange('businessType', v)}>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="llc">LLC</SelectItem>
                      <SelectItem value="corp">Corporation</SelectItem>
                      <SelectItem value="sole">Sole Proprietorship</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Business Email *</Label>
                  <Input type="email" value={formData.businessEmail} onChange={(e) => handleChange('businessEmail', e.target.value)} placeholder="business@example.com" />
                </div>
                <div className="space-y-2">
                  <Label>Business Phone *</Label>
                  <Input type="tel" value={formData.businessPhone} onChange={(e) => handleChange('businessPhone', e.target.value)} placeholder="+1 (555) 123-4567" />
                </div>
                <div className="space-y-2">
                  <Label>Business Description</Label>
                  <Textarea value={formData.description} onChange={(e) => handleChange('description', e.target.value)} rows={4} placeholder="Tell us about your business..." />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Business Address</h2>
                <div className="space-y-2">
                  <Label>Street Address *</Label>
                  <Input value={formData.address} onChange={(e) => handleChange('address', e.target.value)} placeholder="123 Business St" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>City *</Label>
                    <Input value={formData.city} onChange={(e) => handleChange('city', e.target.value)} placeholder="San Francisco" />
                  </div>
                  <div className="space-y-2">
                    <Label>State *</Label>
                    <Input value={formData.state} onChange={(e) => handleChange('state', e.target.value)} placeholder="CA" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>ZIP Code *</Label>
                  <Input value={formData.zipCode} onChange={(e) => handleChange('zipCode', e.target.value)} placeholder="94102" />
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Bank Details for Payouts</h2>
                <p className="text-sm text-muted-foreground mb-4">Your bank information is secure and only used for vendor payouts.</p>
                <div className="space-y-2">
                  <Label>Account Holder Name *</Label>
                  <Input value={formData.bankAccountName} onChange={(e) => handleChange('bankAccountName', e.target.value)} placeholder="Full name on account" />
                </div>
                <div className="space-y-2">
                  <Label>Account Number *</Label>
                  <Input type="password" value={formData.bankAccountNumber} onChange={(e) => handleChange('bankAccountNumber', e.target.value)} placeholder="••••••••••••••••" />
                </div>
                <div className="space-y-2">
                  <Label>Routing Number *</Label>
                  <Input value={formData.bankRoutingNumber} onChange={(e) => handleChange('bankRoutingNumber', e.target.value)} placeholder="000000000" />
                </div>
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold">Upload Required Documents</h2>
                <p className="text-sm text-muted-foreground mb-4">Please upload at least one document to verify your business.</p>
                <div className="space-y-4">
                  {documents.map((doc, index) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Label className="font-semibold">{doc.name}</Label>
                        {doc.file && <span className="text-xs text-success">✓ Uploaded</span>}
                      </div>
                      {!doc.file ? (
                        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-smooth">
                          <input
                            type="file"
                            onChange={(e) => handleDocumentChange(index, e.target.files?.[0] || null)}
                            className="hidden"
                            id={`doc-${index}`}
                            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          />
                          <label htmlFor={`doc-${index}`} className="cursor-pointer">
                            <FileText className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm font-medium">Click to upload or drag and drop</p>
                            <p className="text-xs text-muted-foreground">PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
                          </label>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-success/10 p-3 rounded-lg">
                          <div className="flex items-center gap-2">
                            <File className="w-4 h-4 text-success" />
                            <span className="text-sm">{doc.file.name}</span>
                          </div>
                          <button
                            onClick={() => handleRemoveDocument(index)}
                            className="text-destructive hover:text-destructive/80"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              {currentStep > 1 && <Button variant="outline" onClick={handleBack}><ArrowLeft className="w-4 h-4 mr-2" />Back</Button>}
              {currentStep < 5 ? (
                <Button onClick={handleNext} className="ml-auto">Next<ArrowRight className="w-4 h-4 ml-2" /></Button>
              ) : (
                <Button onClick={handleSubmit} disabled={isLoading} className="ml-auto">{isLoading ? 'Submitting...' : 'Submit Application'}</Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorSignup;
