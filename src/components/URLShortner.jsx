import { useState } from 'react';
import { FiCopy, FiExternalLink } from 'react-icons/fi';

const URLShortener = () => {
  const [urls, setUrls] = useState([]);
  const [formData, setFormData] = useState({
    originalUrl: '',
    customCode: '',
    validityPeriod: 30
  });
  const [errors, setErrors] = useState({});

  const validateUrl = (url) => {
    const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    return urlPattern.test(url);
  };

  const generateShortCode = () => {
    return Math.random().toString(36).substring(2, 8);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.originalUrl) {
      newErrors.originalUrl = 'URL is required';
    } else if (!validateUrl(formData.originalUrl)) {
      newErrors.originalUrl = 'Please enter a valid URL';
    }

    if (formData.validityPeriod < 1 || formData.validityPeriod > 60) {
      newErrors.validityPeriod = 'Validity period must be between 1-60 minutes';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const shortCode = formData.customCode || generateShortCode();
    const expiryDate = new Date(Date.now() + formData.validityPeriod * 60000);
    
    const newUrl = {
      id: Date.now(),
      originalUrl: formData.originalUrl.startsWith('http') ? formData.originalUrl : `https://${formData.originalUrl}`,
      shortCode,
      shortUrl: `http://localhost:3000/${shortCode}`,
      expiryDate,
      createdAt: new Date(),
      clicks: 0
    };

    setUrls([newUrl, ...urls]);
    setFormData({ originalUrl: '', customCode: '', validityPeriod: 30 });
    setErrors({});
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">URL Shortener</h1>
        
        {/* URL Shortener Form */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Original URL *</label>
              <input
                type="text"
                value={formData.originalUrl}
                onChange={(e) => setFormData({...formData, originalUrl: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter URL to shorten"
              />
              {errors.originalUrl && <p className="text-red-500 text-sm mt-1">{errors.originalUrl}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Custom Short Code (Optional)</label>
              <input
                type="text"
                value={formData.customCode}
                onChange={(e) => setFormData({...formData, customCode: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter custom code"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Validity Period (minutes)</label>
              <input
                type="number"
                value={formData.validityPeriod}
                onChange={(e) => setFormData({...formData, validityPeriod: parseInt(e.target.value)})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                min="1"
                max="60"
              />
              {errors.validityPeriod && <p className="text-red-500 text-sm mt-1">{errors.validityPeriod}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Shorten URL
            </button>
          </form>
        </div>

        {/* Shortened URLs List */}
        {urls.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Shortened URLs</h2>
            <div className="space-y-4">
              {urls.map((url) => (
                <div key={url.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Original:</p>
                      <p className="text-blue-600 break-all">{url.originalUrl}</p>
                    </div>
                    <a
                      href={url.originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-blue-600"
                    >
                      <FiExternalLink size={16} />
                    </a>
                  </div>
                  
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex-1">
                      <p className="text-sm text-gray-600">Short URL:</p>
                      <p className="font-mono text-green-600">{url.shortUrl}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(url.shortUrl)}
                      className="text-gray-500 hover:text-blue-600"
                    >
                      <FiCopy size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <p>Created: {url.createdAt.toLocaleString()}</p>
                    </div>
                    <div>
                      <p>Expires: {url.expiryDate.toLocaleString()}</p>
                    </div>
                    <div>
                      <p>Clicks: {url.clicks}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default URLShortener;