import { useState } from "react";
import { ArrowRight, Upload, X, FileText, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { TrustBadge } from "./TrustBadge";
import { motion, AnimatePresence } from "motion/react";
import ReCAPTCHA from "react-google-recaptcha";
import emailjs from "@emailjs/browser";

declare global {
  interface ImportMeta {
    env: {
      VITE_EMAILJS_SERVICE_ID: string;
      VITE_EMAILJS_TEMPLATE_ID: string;
      VITE_EMAILJS_PUBLIC_KEY: string;
      VITE_RECAPTCHA_SITE_KEY: string;
      readonly [key: string]: string | undefined;
    };
  }
}

export function QuoteFormSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    carBrand: "",
    carModel: "",
    yearOfManufacture: "",
    carCondition: "",
    additionalNotes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState<string>("");
  const [validationErrors, setValidationErrors] = useState<{ [key: string]: string }>({});
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);

  const validateForm = () => {
    const errors: { [key: string]: string } = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = "Name must be at least 2 characters";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      errors.phone = "Please enter a valid 10-digit phone number";
    }

    // Email validation
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    // City validation
    if (!formData.city.trim()) {
      errors.city = "City is required";
    }

    // Car Brand validation
    if (!formData.carBrand) {
      errors.carBrand = "Please select a car brand";
    }

    // Year validation
    if (!formData.yearOfManufacture) {
      errors.yearOfManufacture = "Please select year of manufacture";
    }

    // Car Condition validation
    if (!formData.carCondition) {
      errors.carCondition = "Please select car condition";
    }

    // File upload validation - at least 1 file required
    if (uploadedFiles.length === 0) {
      errors.fileUpload = "Please upload at least one document (vehicle photos or RC book)";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();

  //   // Validate form
  //   if (!validateForm()) {
  //     // Scroll to first error
  //     const firstErrorField = Object.keys(validationErrors)[0];
  //     const element = document.getElementById(firstErrorField);
  //     if (element) {
  //       element.scrollIntoView({ behavior: 'smooth', block: 'center' });
  //     }
  //     return;
  //   }

  //   console.log("Form submitted:", formData);
  //   console.log("Uploaded files:", uploadedFiles);
  //   setSubmitted(true);
  //   setShowSuccessModal(true);

  //   // Reset submitted state after animation
  //   setTimeout(() => setSubmitted(false), 1000);
  // };



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!captchaValue) {
      alert("Please verify CAPTCHA");
      return;
    }

    if (!validateForm()) return;

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          city: formData.city,
          carBrand: formData.carBrand,
          carModel: formData.carModel,
          yearOfManufacture: formData.yearOfManufacture,
          carCondition: formData.carCondition,
          additionalNotes: formData.additionalNotes,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log("Email sent:", result.text);

      setSubmitted(true);
      setShowSuccessModal(true);

    } catch (error) {
      console.error("Email error:", error);
    }
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    // Refresh the page after closing modal
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleConditionChange = (condition: string) => {
    setFormData({
      ...formData,
      carCondition: condition,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadError("");
    const fileArray = Array.from(files);
    const newFiles: File[] = [];

    // Check if total files exceed 10
    if (uploadedFiles.length + fileArray.length > 10) {
      setUploadError("Maximum 10 documents allowed");
      return;
    }

    // Validate each file
    for (const file of fileArray) {
      // Check file size (2MB max)
      if (file.size > 2 * 1024 * 1024) {
        setUploadError(`${file.name} exceeds 2MB limit`);
        continue;
      }

      // Check file type (images and PDFs only)
      const allowedTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
        "application/pdf"
      ];
      if (!allowedTypes.includes(file.type)) {
        setUploadError(`${file.name} is not a valid file type (only images and PDFs allowed)`);
        continue;
      }

      newFiles.push(file);
    }

    setUploadedFiles((prevFiles) => [...prevFiles, ...newFiles]);
    // Reset input
    e.target.value = "";
  };

  const handleFileRemove = (index: number) => {
    setUploadedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
    setUploadError("");
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) {
      return <ImageIcon className="w-4 h-4" />;
    }
    return <FileText className="w-4 h-4" />;
  };

  return (
    <section id="quote-form" className="bg-gradient-to-br from-blue-50 via-purple-50 to-white py-16 sm:py-20 md:py-24 px-4 sm:px-8 relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-10 right-10 w-64 sm:w-80 h-64 sm:h-80 bg-blue-400 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-10 left-10 w-64 sm:w-80 h-64 sm:h-80 bg-purple-400 rounded-full blur-3xl opacity-20" />

      <div className="max-w-[560px] mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-semibold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
            ⚡ Get Your Free Quote in 2 Minutes
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-slate-900 px-2" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Turn Your Old Car Into <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Cash Today</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg px-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Fill out the form below and get an instant quote
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl border-2 border-purple-100 p-6 sm:p-8 shadow-2xl shadow-purple-500/10"
        >
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm sm:text-base"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                {validationErrors.fullName && (
                  <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {validationErrors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-sm sm:text-base"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                {validationErrors.phone && (
                  <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {validationErrors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
              {validationErrors.email && (
                <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {validationErrors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
              {validationErrors.city && (
                <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {validationErrors.city}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="carBrand" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Car Brand
                </label>
                <select
                  id="carBrand"
                  name="carBrand"
                  value={formData.carBrand}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <option value="">Select Brand</option>
                  <option value="Maruti Suzuki">Maruti Suzuki</option>
                  <option value="Hyundai">Hyundai</option>
                  <option value="Tata">Tata</option>
                  <option value="Mahindra">Mahindra</option>
                  <option value="Honda">Honda</option>
                  <option value="Toyota">Toyota</option>
                  <option value="Ford">Ford</option>
                  <option value="Renault">Renault</option>
                  <option value="Nissan">Nissan</option>
                  <option value="Other">Other</option>
                </select>
                {validationErrors.carBrand && (
                  <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {validationErrors.carBrand}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="carModel" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Car Model
                </label>
                <input
                  type="text"
                  id="carModel"
                  name="carModel"
                  value={formData.carModel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
                {validationErrors.carModel && (
                  <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {validationErrors.carModel}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="yearOfManufacture" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                Year of Manufacture
              </label>
              <select
                id="yearOfManufacture"
                name="yearOfManufacture"
                value={formData.yearOfManufacture}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all bg-white"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <option value="">Select Year</option>
                {Array.from({ length: 30 }, (_, i) => 2026 - i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
              {validationErrors.yearOfManufacture && (
                <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {validationErrors.yearOfManufacture}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-3 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                Car Condition <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-3">
                {["Running", "Non-Running", "Damaged"].map((condition) => (
                  <button
                    key={condition}
                    type="button"
                    onClick={() => handleConditionChange(condition)}
                    className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all ${formData.carCondition === condition
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                        : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                      }`}
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {condition}
                  </button>
                ))}
              </div>
              {validationErrors.carCondition && (
                <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {validationErrors.carCondition}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="additionalNotes" className="block text-sm font-medium mb-2 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                Additional Notes (Optional)
              </label>
              <textarea
                id="additionalNotes"
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
                placeholder="Tell us more about your vehicle..."
              />
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-3 text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                Upload Documents <span className="text-red-500">*</span>
                <span className="text-xs text-slate-500 ml-2">
                  (Max 10 files, 2MB each - Images & PDFs only)
                </span>
              </label>

              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 hover:border-purple-400 transition-colors">
                <label
                  htmlFor="fileUpload"
                  className="flex flex-col items-center justify-center cursor-pointer py-4"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mb-3">
                    <Upload className="w-6 h-6 text-purple-600" />
                  </div>
                  <p className="text-sm font-medium text-slate-700 mb-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Images (JPG, PNG, GIF, WEBP) or PDF files
                  </p>
                  <p className="text-xs text-slate-500 mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {uploadedFiles.length}/10 files uploaded
                  </p>
                </label>
                <input
                  type="file"
                  id="fileUpload"
                  name="fileUpload"
                  multiple
                  accept="image/jpeg,image/jpg,image/png,image/gif,image/webp,application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploadedFiles.length >= 10}
                />
              </div>

              {uploadError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <p className="text-red-600 text-sm flex items-center gap-2" style={{ fontFamily: "'Inter', sans-serif" }}>
                    <X className="w-4 h-4" />
                    {uploadError}
                  </p>
                </motion.div>
              )}

              {uploadedFiles.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 space-y-2"
                >
                  <p className="text-sm font-medium text-slate-700" style={{ fontFamily: "'Inter', sans-serif" }}>
                    Uploaded Files:
                  </p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {uploadedFiles.map((file, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-purple-100 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                            {getFileIcon(file.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate" style={{ fontFamily: "'Inter', sans-serif" }}>
                              {file.name}
                            </p>
                            <p className="text-xs text-slate-500" style={{ fontFamily: "'Inter', sans-serif" }}>
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleFileRemove(index)}
                          className="ml-3 p-2 rounded-full hover:bg-red-100 text-red-500 hover:text-red-700 transition-colors flex-shrink-0"
                          title="Remove file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
              {validationErrors.fileUpload && (
                <p className="text-red-500 text-xs mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {validationErrors.fileUpload}
                </p>
              )}
            </div>

            <div className="flex justify-center mt-4">
              <ReCAPTCHA
                sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                onChange={(value: string | null) => setCaptchaValue(value)}
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={submitted}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 relative overflow-hidden group ${submitted
                  ? "bg-green-500 text-white"
                  : "bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-purple-500/40"
                }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {!submitted && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{
                    x: ["-100%", "100%"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {submitted ? (
                  <>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </motion.span>
                    Quote Requested!
                  </>
                ) : (
                  <>
                    Get Free Quote
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </>
                )}
              </span>
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between gap-4 flex-wrap">
            <TrustBadge text="100% Free Service" />
            <TrustBadge text="Quick Response" />
            <TrustBadge text="Secure Information" />
          </div>
        </motion.div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            onClick={closeSuccessModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Success Icon with Animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="flex items-center justify-center mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-xl opacity-50 animate-pulse" />
                  <div className="relative w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
                  </div>
                </div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl sm:text-3xl font-bold text-center mb-3 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Thank You!
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-base sm:text-lg text-center text-slate-600 mb-8 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Your details have been submitted and our team will reach out to you soon.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={closeSuccessModal}
                className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Close
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}