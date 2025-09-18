import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Crown, ArrowRight, ArrowLeft, Upload, Check, User, Palette, Award, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";

const formSchema = z.object({
  // Personal Information
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  location: z.string().min(2, "Location is required"),
  bio: z.string().min(50, "Bio must be at least 50 characters").max(500, "Bio must be less than 500 characters"),
  
  // Portfolio Details
  website: z.string().url("Please enter a valid website URL").optional().or(z.literal("")),
  instagram: z.string().optional(),
  twitter: z.string().optional(),
  artStyle: z.string().min(2, "Art style is required"),
  
  // Experience
  yearsActive: z.string().min(1, "Years active is required"),
  notableExhibitions: z.string().optional(),
  awards: z.string().optional(),
  
  // Artist Statement
  artistStatement: z.string().min(100, "Artist statement must be at least 100 characters").max(1000, "Artist statement must be less than 1000 characters"),
  whyJoin: z.string().min(50, "Please explain why you want to join").max(500, "Reason must be less than 500 characters"),
});

type FormData = z.infer<typeof formSchema>;

const JoinOpulentSociety = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [portfolioFiles, setPortfolioFiles] = useState<File[]>([]);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      location: "",
      bio: "",
      website: "",
      instagram: "",
      twitter: "",
      artStyle: "",
      yearsActive: "",
      notableExhibitions: "",
      awards: "",
      artistStatement: "",
      whyJoin: "",
    },
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const stepTitles = [
    { title: "Personal Information", icon: User },
    { title: "Portfolio & Social", icon: Palette },
    { title: "Experience & Credentials", icon: Award },
    { title: "Artist Statement", icon: FileText },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length + portfolioFiles.length > 5) {
      toast.error("Maximum 5 portfolio images allowed");
      return;
    }
    setPortfolioFiles([...portfolioFiles, ...files]);
  };

  const removeFile = (index: number) => {
    setPortfolioFiles(portfolioFiles.filter((_, i) => i !== index));
  };

  const nextStep = async () => {
    const fieldsToValidate = getFieldsForStep(currentStep);
    const isStepValid = await form.trigger(fieldsToValidate);
    
    if (isStepValid) {
      setCurrentStep(Math.min(currentStep + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setCurrentStep(Math.max(currentStep - 1, 1));
  };

  const getFieldsForStep = (step: number): (keyof FormData)[] => {
    switch (step) {
      case 1: return ["fullName", "email", "location", "bio"];
      case 2: return ["website", "artStyle"];
      case 3: return ["yearsActive"];
      case 4: return ["artistStatement", "whyJoin"];
      default: return [];
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log("Application Data:", data);
    console.log("Portfolio Files:", portfolioFiles);
    
    toast.success("Application submitted successfully! We'll review your application and get back to you within 7-10 business days.");
    setIsSubmitting(false);
    
    // Reset form
    form.reset();
    setCurrentStep(1);
    setPortfolioFiles([]);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name *</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address *</FormLabel>
                  <FormControl>
                    <Input placeholder="artist@example.com" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location *</FormLabel>
                  <FormControl>
                    <Input placeholder="City, Country" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Tell us about yourself as an artist (50-500 characters)"
                      className="min-h-[100px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value?.length || 0}/500 characters
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Portfolio Website</FormLabel>
                  <FormControl>
                    <Input placeholder="https://your-portfolio.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="instagram"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Instagram Handle</FormLabel>
                    <FormControl>
                      <Input placeholder="@yourhandle" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="twitter"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Twitter Handle</FormLabel>
                    <FormControl>
                      <Input placeholder="@yourhandle" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="artStyle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Art Style/Medium *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Digital Surrealism, Abstract Photography, 3D Art" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Portfolio Upload */}
            <div className="space-y-4">
              <FormLabel>Portfolio Samples (Max 5 images)</FormLabel>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="portfolio-upload"
                />
                <label htmlFor="portfolio-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click to upload portfolio images</p>
                </label>
              </div>
              
              {portfolioFiles.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {portfolioFiles.map((file, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Portfolio ${index + 1}`}
                        className="w-full h-20 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="yearsActive"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Years Active as Artist *</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 5 years" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="notableExhibitions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notable Exhibitions/Shows</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="List any notable exhibitions, galleries, or shows you've participated in"
                      className="min-h-[80px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="awards"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Awards & Recognition</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Any awards, grants, or recognition you've received"
                      className="min-h-[80px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="artistStatement"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Artist Statement *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe your artistic vision, inspiration, and creative process (100-1000 characters)"
                      className="min-h-[120px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value?.length || 0}/1000 characters
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="whyJoin"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Why Join the Opulent Art Society? *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Explain why you want to join our exclusive community and what you hope to achieve (50-500 characters)"
                      className="min-h-[100px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormDescription>
                    {field.value?.length || 0}/500 characters
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background pt-[88px] pb-20">
      <Header />
      
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-gemstones-amethyst/5 via-transparent to-gemstones-pink-spinel/5"></div>
      <div className="absolute top-40 left-1/4 w-32 h-32 bg-gemstones-amethyst/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 right-1/4 w-40 h-40 bg-gemstones-pink-spinel/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel rounded-xl flex items-center justify-center shadow-gemstones-amethyst animate-glow">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold font-elegant">
              <span className="text-platinum">Join the</span>
              <span className="bg-gradient-to-r from-gemstones-amethyst via-gemstones-pink-spinel to-gemstones-sapphire bg-clip-text text-transparent"> Opulent Art Society</span>
            </h1>
          </div>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Apply for verification and become part of an exclusive community of renowned digital artists.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-4">
            {stepTitles.map((step, index) => {
              const StepIcon = step.icon;
              const stepNumber = index + 1;
              const isActive = stepNumber === currentStep;
              const isCompleted = stepNumber < currentStep;
              
              return (
                <div key={stepNumber} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                    isCompleted 
                      ? 'bg-gemstones-emerald border-gemstones-emerald text-white' 
                      : isActive 
                        ? 'border-gemstones-amethyst text-gemstones-amethyst bg-gemstones-amethyst/10' 
                        : 'border-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <StepIcon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium hidden md:block ${
                    isActive ? 'text-gemstones-amethyst' : isCompleted ? 'text-gemstones-emerald' : 'text-muted-foreground'
                  }`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form */}
        <Card className="max-w-4xl mx-auto bg-card/50 backdrop-blur-xl border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              {(() => {
                const StepIcon = stepTitles[currentStep - 1].icon;
                return <StepIcon className="w-6 h-6 text-gemstones-amethyst" />;
              })()}
              Step {currentStep}: {stepTitles[currentStep - 1].title}
            </CardTitle>
          </CardHeader>
          
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                {renderStep()}
                
                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-8 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  
                  {currentStep < totalSteps ? (
                    <Button
                      type="button"
                      onClick={nextStep}
                      className="bg-gradient-to-r from-gemstones-amethyst to-gemstones-pink-spinel hover:from-gemstones-pink-spinel hover:to-gemstones-amethyst text-white"
                    >
                      Next Step
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-gemstones-emerald to-gemstones-sapphire hover:from-gemstones-sapphire hover:to-gemstones-emerald text-white"
                    >
                      {isSubmitting ? (
                        <>
                          <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Crown className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Benefits Section */}
        <div className="max-w-4xl mx-auto mt-12 text-center">
          <h3 className="text-xl font-bold text-foreground mb-6 font-elegant">What You'll Get as a Verified Artist</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Crown, title: "Verified Badge", description: "Official verification status and premium visibility" },
              { icon: Palette, title: "Advanced Tools", description: "Access to premium creation and analytics tools" },
              { icon: Sparkles, title: "Exclusive Community", description: "Network with collectors and fellow verified artists" }
            ].map((benefit, index) => (
              <Card key={index} className="bg-card/30 backdrop-blur-xl border-border p-4">
                <benefit.icon className="w-8 h-8 text-gemstones-amethyst mx-auto mb-3" />
                <h4 className="font-semibold text-card-foreground mb-2">{benefit.title}</h4>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default JoinOpulentSociety;