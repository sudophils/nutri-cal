'use client';

import { useState } from 'react';
import { Camera, Upload, Zap, Target, Shield, Clock, Menu, X, ArrowRight, Play, ChefHat, BookOpen, List } from 'lucide-react';

interface FoodItem {
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface NutritionTotal {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
}

interface NutritionData {
  food: FoodItem[];
  total: NutritionTotal;
  recipes?: Recipe[];
}

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [nutritionData, setNutritionData] = useState<NutritionData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'nutrition' | 'recipe'>('nutrition');

  const handleImageSelect = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
      setNutritionData(null);
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const handleCameraCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageSelect(file);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const response = await fetch(selectedImage);
      const blob = await response.blob();
      const file = new File([blob], 'meal.jpg', { type: 'image/jpeg' });

      const formData = new FormData();
      formData.append('image', file);

      const apiResponse = await fetch('/api/analyze', {
        method: 'POST',
        body: formData,
      });

      if (!apiResponse.ok) {
        throw new Error('Analysis failed');
      }

      const result = await apiResponse.json();
      
      if (result.success && result.data) {
        setNutritionData({
          food: result.data.food,
          total: result.data.total,
          recipes: result.data.recipes || []
        });
      } else {
        // Show the actual error message from the API
        alert(result.message || result.error || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Zap className="h-8 w-8 text-green-600 mr-2" />
              <span className="text-2xl font-bold text-gray-800">
                Nutri<span className="text-green-600">Cal</span> AI
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-gray-600 hover:text-green-600 transition-colors font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-gray-600 hover:text-green-600 transition-colors font-medium"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('analyze')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition-colors font-medium"
              >
                Try Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <div className="flex flex-col space-y-4">
                <button 
                  onClick={() => scrollToSection('home')}
                  className="text-gray-600 hover:text-green-600 transition-colors font-medium text-left"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-gray-600 hover:text-green-600 transition-colors font-medium text-left"
                >
                  Features
                </button>
                <button 
                  onClick={() => scrollToSection('analyze')}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-full transition-colors font-medium w-fit"
                >
                  Try Now
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="container mx-auto px-4 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                Instant Nutrition
                <span className="text-green-600 block">Analysis</span>
                from Photos
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
                Simply snap a photo of your meal and get detailed macronutrient breakdown in seconds. 
                Powered by advanced AI for accurate, instant nutrition insights.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => scrollToSection('analyze')}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full transition-colors font-semibold text-lg flex items-center justify-center"
                >
                  Start Analyzing
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="border border-gray-300 hover:border-green-600 text-gray-700 hover:text-green-600 px-8 py-4 rounded-full transition-colors font-semibold text-lg flex items-center justify-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">99%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">&lt;2s</div>
                  <div className="text-sm text-gray-600">Analysis Time</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-800">50K+</div>
                  <div className="text-sm text-gray-600">Meals Analyzed</div>
                </div>
              </div>
            </div>

            {/* Hero Image/Visual */}
            <div className="relative">
              <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-3xl p-8 lg:p-12">
                <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm font-medium text-gray-600">Nutrition Analysis</div>
                    <Zap className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-red-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-red-700">28.5g</div>
                      <div className="text-xs text-red-600">Protein</div>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <div className="text-lg font-bold text-blue-700">45.2g</div>
                      <div className="text-xs text-blue-600">Carbs</div>
                    </div>
                  </div>
                  <div className="bg-orange-50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-orange-700">387</div>
                    <div className="text-sm text-orange-600">Total Calories</div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 bg-green-500 text-white p-3 rounded-full animate-pulse">
                <Camera className="h-6 w-6" />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white p-3 rounded-full animate-bounce">
                <Target className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose NutriCal AI?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced AI technology meets user-friendly design to deliver the most accurate and fastest nutrition analysis available.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-lg transition-shadow">
              <div className="bg-green-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Instant Results</h3>
              <p className="text-gray-600">
                Get detailed nutrition analysis in under 2 seconds. No waiting, no delays - just instant, accurate results.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-lg transition-shadow">
              <div className="bg-blue-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">99% Accurate</h3>
              <p className="text-gray-600">
                Our advanced AI model has been trained on millions of food images to provide the most accurate nutritional data.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-lg transition-shadow">
              <div className="bg-purple-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Privacy First</h3>
              <p className="text-gray-600">
                Your photos are processed securely and never stored. Complete privacy and data protection guaranteed.
              </p>
            </div>
          </div>

          {/* Additional features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Camera className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-800">Camera Integration</div>
                <div className="text-sm text-gray-600">Direct photo capture</div>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Upload className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-800">File Upload</div>
                <div className="text-sm text-gray-600">Upload existing images</div>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Clock className="h-8 w-8 text-purple-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-800">Real-time</div>
                <div className="text-sm text-gray-600">Instant processing</div>
              </div>
            </div>
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <Target className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <div className="font-semibold text-gray-800">Detailed Macros</div>
                <div className="text-sm text-gray-600">Complete breakdown</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analyze Section */}
      <section id="analyze" className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Try NutriCal AI Now
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload a photo of your meal or take a picture to get instant nutrition analysis
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Upload Section */}
            <div className="order-2 lg:order-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                  Upload Your Meal
                </h3>

                {!selectedImage ? (
                  <div className="space-y-4">
                    {/* File Upload */}
                    <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <Upload className="w-10 h-10 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PNG, JPG or JPEG (MAX. 10MB)</p>
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleFileUpload}
                      />
                    </label>

                    {/* Camera Capture */}
                    <div className="text-center">
                      <span className="text-gray-400 text-sm">or</span>
                    </div>
                    <label className="flex items-center justify-center w-full h-14 bg-green-600 hover:bg-green-700 text-white rounded-xl cursor-pointer transition-colors">
                      <Camera className="w-5 h-5 mr-2" />
                      <span className="font-medium">Take Photo</span>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        capture="environment"
                        onChange={handleCameraCapture}
                      />
                    </label>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Preview */}
                    <div className="relative">
                      <div 
                        className="w-full h-48 bg-cover bg-center rounded-xl"
                        style={{ backgroundImage: `url(${selectedImage})` }}
                      />
                      <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Analyze Button */}
                    <button
                      onClick={analyzeImage}
                      disabled={isAnalyzing}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center"
                    >
                      {isAnalyzing ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Analyzing...
                        </div>
                      ) : (
                        <>
                          <Zap className="w-5 h-5 mr-2" />
                          Analyze Nutrition
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Results Section */}
            <div className="order-1 lg:order-2">
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 h-full">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                  Nutrition Analysis
                </h3>

                {!nutritionData ? (
                  <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Zap className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-medium mb-2">Ready to analyze</p>
                    <p className="text-sm text-center">
                      Upload a photo of your meal to see detailed nutrition information
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Tab Navigation */}
                    <div className="flex border-b border-gray-200">
                      <button
                        onClick={() => setActiveTab('nutrition')}
                        className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                          activeTab === 'nutrition'
                            ? 'border-b-2 border-green-600 text-green-600'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        <Target className="w-4 h-4 inline mr-2" />
                        Nutrition
                      </button>
                      {nutritionData.recipes && nutritionData.recipes.length > 0 && (
                        <button
                          onClick={() => setActiveTab('recipe')}
                          className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                            activeTab === 'recipe'
                              ? 'border-b-2 border-green-600 text-green-600'
                              : 'text-gray-500 hover:text-gray-700'
                          }`}
                        >
                          <ChefHat className="w-4 h-4 inline mr-2" />
                          Recipe
                        </button>
                      )}
                    </div>

                    {/* Tab Content */}
                    <div className="max-h-80 overflow-y-auto">
                      {activeTab === 'nutrition' && (
                        <div className="space-y-6">
                          {/* Total Summary */}
                          <div className="text-center bg-gradient-to-r from-orange-100 to-orange-50 rounded-xl p-4">
                            <p className="text-sm text-orange-600 font-medium uppercase tracking-wide">Total Nutrition</p>
                            <p className="text-3xl font-bold text-orange-700">{nutritionData.total.calories} cal</p>
                          </div>

                          {/* Total Macros */}
                          <div className="grid grid-cols-3 gap-3">
                            <div className="text-center bg-gradient-to-r from-red-100 to-red-50 rounded-lg p-3">
                              <p className="text-xs text-red-600 font-medium uppercase tracking-wide mb-1">Protein</p>
                              <p className="text-lg font-bold text-red-700">{nutritionData.total.protein}g</p>
                            </div>
                            <div className="text-center bg-gradient-to-r from-blue-100 to-blue-50 rounded-lg p-3">
                              <p className="text-xs text-blue-600 font-medium uppercase tracking-wide mb-1">Carbs</p>
                              <p className="text-lg font-bold text-blue-700">{nutritionData.total.carbs}g</p>
                            </div>
                            <div className="text-center bg-gradient-to-r from-yellow-100 to-yellow-50 rounded-lg p-3">
                              <p className="text-xs text-yellow-600 font-medium uppercase tracking-wide mb-1">Fat</p>
                              <p className="text-lg font-bold text-yellow-700">{nutritionData.total.fat}g</p>
                            </div>
                          </div>

                          {/* Food Items Breakdown */}
                          <div>
                            <h4 className="text-lg font-semibold text-gray-800 mb-3">Food Items Detected</h4>
                            <div className="space-y-3">
                              {nutritionData.food.map((item, index) => (
                                <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                                  <div className="flex justify-between items-start mb-2">
                                    <div>
                                      <p className="font-medium text-gray-800">{item.name}</p>
                                      <p className="text-sm text-gray-600">{item.quantity}</p>
                                    </div>
                                    <span className="text-sm font-semibold text-orange-600">{item.calories} cal</span>
                                  </div>
                                  <div className="grid grid-cols-3 gap-4 mt-2 pt-2 border-t border-gray-200">
                                    <div className="text-center">
                                      <p className="text-xs text-red-600 font-medium">Protein</p>
                                      <p className="text-sm font-semibold text-red-700">{item.protein}g</p>
                                    </div>
                                    <div className="text-center">
                                      <p className="text-xs text-blue-600 font-medium">Carbs</p>
                                      <p className="text-sm font-semibold text-blue-700">{item.carbs}g</p>
                                    </div>
                                    <div className="text-center">
                                      <p className="text-xs text-yellow-600 font-medium">Fat</p>
                                      <p className="text-sm font-semibold text-yellow-700">{item.fat}g</p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {activeTab === 'recipe' && nutritionData.recipes && nutritionData.recipes.length > 0 && (
                        <div className="space-y-6">
                          {nutritionData.recipes.map((recipe, recipeIndex) => (
                            <div key={recipeIndex} className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-4 border border-gray-200">
                              <div className="flex items-start mb-4">
                                <ChefHat className="w-6 h-6 text-green-600 mr-3 mt-1" />
                                <div>
                                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{recipe.title}</h4>
                                  <p className="text-sm text-gray-600 mb-4">{recipe.description}</p>
                                </div>
                              </div>

                              {/* Ingredients */}
                              <div className="mb-4">
                                <div className="flex items-center mb-3">
                                  <List className="w-5 h-5 text-blue-600 mr-2" />
                                  <h5 className="font-semibold text-gray-800">Ingredients</h5>
                                </div>
                                <ul className="space-y-1 bg-white rounded-lg p-3 border border-gray-200">
                                  {recipe.ingredients.map((ingredient, idx) => (
                                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></span>
                                      {ingredient}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Steps */}
                              <div>
                                <div className="flex items-center mb-3">
                                  <BookOpen className="w-5 h-5 text-orange-600 mr-2" />
                                  <h5 className="font-semibold text-gray-800">Instructions</h5>
                                </div>
                                <ol className="space-y-2 bg-white rounded-lg p-3 border border-gray-200">
                                  {recipe.steps.map((step, idx) => (
                                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                                      <span className="bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                                        {idx + 1}
                                      </span>
                                      {step}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={() => {
                        setSelectedImage(null);
                        setNutritionData(null);
                        setActiveTab('nutrition');
                      }}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                    >
                      Analyze Another Meal
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Zap className="h-8 w-8 text-green-600 mr-2" />
            <span className="text-2xl font-bold">
              Nutri<span className="text-green-600">Cal</span> AI
            </span>
          </div>
          <p className="text-gray-400 mb-4">
            Powered by AI • Instant results • Privacy focused
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>© 2024 NutriCal AI. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}