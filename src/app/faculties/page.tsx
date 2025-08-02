'use client';

import { useState, useEffect } from 'react';
import { X, Mail, Phone, Award, BookOpen, Users, Search, Filter, MapPin, Calendar, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type Faculty = {
  id: number;
  name: string;
  title: string;
  department: string;
  experience: string;
  specialization: string;
  qualification: string;
  email: string;
  phone: string;
  image: string;
  bio: string;
  rating: number;
  publications: number;
  students: number;
  location: string;
  joinDate: string;
  researchInterests: string[];
};

const faculties: Faculty[] = [
  {
    id: 1,
    name: 'Dr. Anjali Sharma',
    title: 'Professor of Computer Science',
    department: 'CSE',
    experience: '15+ years',
    specialization: 'Artificial Intelligence, Machine Learning, Data Science',
    qualification: 'Ph.D. in Computer Science from IIT Delhi',
    email: 'anjali.sharma@university.edu',
    phone: '+91-9876543210',
    image: '/u.png',
    bio: 'Dr. Anjali Sharma has over 15 years of teaching and research experience in computer science. She has published 40+ research papers and guided multiple Ph.D. students. Her focus areas include ethical AI, deep learning models, and scalable data solutions.',
    rating: 4.9,
    publications: 42,
    students: 28,
    location: 'Delhi Campus',
    joinDate: '2009',
    researchInterests: ['AI Ethics', 'Deep Learning', 'Computer Vision']
  },
  {
    id: 2,
    name: 'Prof. Rajeev Khanna',
    title: 'Associate Professor of Electronics',
    department: 'ECE',
    experience: '12 years',
    specialization: 'Embedded Systems, VLSI Design',
    qualification: 'M.Tech from NIT Trichy',
    email: 'rajeev.khanna@university.edu',
    phone: '+91-8765432109',
    image: '/u.png',
    bio: 'Prof. Rajeev Khanna specializes in embedded systems and VLSI design. He has worked in industry before transitioning into academia and brings practical knowledge to his lectures.',
    rating: 4.7,
    publications: 25,
    students: 19,
    location: 'Mumbai Campus',
    joinDate: '2012',
    researchInterests: ['IoT Systems', 'Chip Design', 'Signal Processing']
  },
  {
    id: 3,
    name: 'Dr. Meenakshi Verma',
    title: 'Assistant Professor of Mechanical Engineering',
    department: 'ME',
    experience: '8 years',
    specialization: 'Thermodynamics, Fluid Mechanics',
    qualification: 'Ph.D. from IIT Kanpur',
    email: 'meenakshi.verma@university.edu',
    phone: '+91-9123456780',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Verma is an enthusiastic researcher and teacher with focus on sustainability in mechanical processes. Her current research is on green cooling systems and energy-efficient turbines.',
    rating: 4.8,
    publications: 18,
    students: 15,
    location: 'Bangalore Campus',
    joinDate: '2016',
    researchInterests: ['Green Energy', 'Thermal Systems', 'Sustainability']
  },
  {
    id: 4,
    name: 'Dr. Arjun Patel',
    title: 'Professor of Civil Engineering',
    department: 'CE',
    experience: '20 years',
    specialization: 'Structural Engineering, Earthquake Engineering',
    qualification: 'Ph.D. from IIT Bombay',
    email: 'arjun.patel@university.edu',
    phone: '+91-9234567801',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Patel is a renowned expert in structural and earthquake engineering with extensive experience in designing earthquake-resistant structures.',
    rating: 4.9,
    publications: 35,
    students: 22,
    location: 'Delhi Campus',
    joinDate: '2004',
    researchInterests: ['Seismic Design', 'Smart Materials', 'Infrastructure']
  },
  {
    id: 5,
    name: 'Dr. Priya Nair',
    title: 'Associate Professor of Biotechnology',
    department: 'BT',
    experience: '11 years',
    specialization: 'Genetic Engineering, Bioinformatics',
    qualification: 'Ph.D. from AIIMS Delhi',
    email: 'priya.nair@university.edu',
    phone: '+91-9345678012',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Nair specializes in genetic engineering and computational biology. She leads several research projects on personalized medicine and drug discovery.',
    rating: 4.8,
    publications: 29,
    students: 17,
    location: 'Hyderabad Campus',
    joinDate: '2013',
    researchInterests: ['Gene Therapy', 'Personalized Medicine', 'Bioinformatics']
  },
  {
    id: 6,
    name: 'Prof. Vikram Singh',
    title: 'Professor of Chemical Engineering',
    department: 'CHE',
    experience: '18 years',
    specialization: 'Process Engineering, Catalysis',
    qualification: 'Ph.D. from IIT Madras',
    email: 'vikram.singh@university.edu',
    phone: '+91-9456789123',
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=400&h=400&fit=crop&crop=face',
    bio: 'Prof. Singh is an expert in chemical process engineering and catalysis research. He has extensive industrial collaboration experience.',
    rating: 4.7,
    publications: 38,
    students: 24,
    location: 'Chennai Campus',
    joinDate: '2006',
    researchInterests: ['Green Chemistry', 'Process Optimization', 'Nanocatalysis']
  },
  {
    id: 7,
    name: 'Dr. Kavita Gupta',
    title: 'Assistant Professor of Mathematics',
    department: 'MATH',
    experience: '7 years',
    specialization: 'Applied Mathematics, Numerical Analysis',
    qualification: 'Ph.D. from ISI Kolkata',
    email: 'kavita.gupta@university.edu',
    phone: '+91-9567890234',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Gupta works on applied mathematics with focus on numerical methods and computational mathematics for engineering applications.',
    rating: 4.6,
    publications: 15,
    students: 12,
    location: 'Kolkata Campus',
    joinDate: '2017',
    researchInterests: ['Computational Math', 'Optimization', 'Data Analysis']
  },
  {
    id: 8,
    name: 'Dr. Rohit Agarwal',
    title: 'Professor of Physics',
    department: 'PHY',
    experience: '16 years',
    specialization: 'Quantum Physics, Condensed Matter',
    qualification: 'Ph.D. from TIFR Mumbai',
    email: 'rohit.agarwal@university.edu',
    phone: '+91-9678901345',
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Agarwal is a theoretical physicist working on quantum systems and condensed matter physics with applications in quantum computing.',
    rating: 4.9,
    publications: 44,
    students: 20,
    location: 'Pune Campus',
    joinDate: '2008',
    researchInterests: ['Quantum Computing', 'Condensed Matter', 'Superconductivity']
  },
  {
    id: 9,
    name: 'Dr. Sunita Reddy',
    title: 'Associate Professor of Environmental Science',
    department: 'ENV',
    experience: '10 years',
    specialization: 'Environmental Chemistry, Pollution Control',
    qualification: 'Ph.D. from JNU Delhi',
    email: 'sunita.reddy@university.edu',
    phone: '+91-9789012456',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Reddy focuses on environmental chemistry and sustainable technologies for pollution control and environmental remediation.',
    rating: 4.8,
    publications: 26,
    students: 16,
    location: 'Bangalore Campus',
    joinDate: '2014',
    researchInterests: ['Water Treatment', 'Air Pollution', 'Green Technology']
  },
  {
    id: 10,
    name: 'Prof. Amit Kumar',
    title: 'Professor of Aerospace Engineering',
    department: 'AE',
    experience: '19 years',
    specialization: 'Aerodynamics, Flight Mechanics',
    qualification: 'Ph.D. from IISc Bangalore',
    email: 'amit.kumar@university.edu',
    phone: '+91-9890123567',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    bio: 'Prof. Kumar is an aerospace engineering expert with extensive research in aerodynamics and aircraft design. He has worked with ISRO on multiple projects.',
    rating: 4.9,
    publications: 41,
    students: 25,
    location: 'Bangalore Campus',
    joinDate: '2005',
    researchInterests: ['Aircraft Design', 'CFD', 'Space Technology']
  },
  {
    id: 11,
    name: 'Dr. Neha Joshi',
    title: 'Assistant Professor of Information Technology',
    department: 'IT',
    experience: '6 years',
    specialization: 'Cybersecurity, Network Security',
    qualification: 'Ph.D. from IIT Guwahati',
    email: 'neha.joshi@university.edu',
    phone: '+91-9901234678',
    image: 'https://images.unsplash.com/photo-1594736797933-d0382ba73786?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Joshi specializes in cybersecurity and network security with focus on developing secure communication protocols and threat detection systems.',
    rating: 4.7,
    publications: 14,
    students: 11,
    location: 'Guwahati Campus',
    joinDate: '2018',
    researchInterests: ['Cybersecurity', 'Blockchain', 'Network Protocols']
  },
  {
    id: 12,
    name: 'Dr. Sanjay Mishra',
    title: 'Professor of Electrical Engineering',
    department: 'EE',
    experience: '17 years',
    specialization: 'Power Systems, Renewable Energy',
    qualification: 'Ph.D. from IIT Roorkee',
    email: 'sanjay.mishra@university.edu',
    phone: '+91-9012345789',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Mishra is an expert in power systems and renewable energy integration with smart grid technologies.',
    rating: 4.8,
    publications: 36,
    students: 23,
    location: 'Roorkee Campus',
    joinDate: '2007',
    researchInterests: ['Smart Grids', 'Solar Energy', 'Power Electronics']
  },
  {
    id: 13,
    name: 'Dr. Pooja Shah',
    title: 'Associate Professor of Management Studies',
    department: 'MS',
    experience: '9 years',
    specialization: 'Strategic Management, Organizational Behavior',
    qualification: 'Ph.D. from IIM Ahmedabad',
    email: 'pooja.shah@university.edu',
    phone: '+91-9123456790',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Shah specializes in strategic management and organizational behavior with extensive consulting experience with Fortune 500 companies.',
    rating: 4.8,
    publications: 21,
    students: 18,
    location: 'Ahmedabad Campus',
    joinDate: '2015',
    researchInterests: ['Leadership', 'Innovation Management', 'Corporate Strategy']
  },
  {
    id: 14,
    name: 'Prof. Rajesh Tiwari',
    title: 'Professor of Metallurgical Engineering',
    department: 'MET',
    experience: '21 years',
    specialization: 'Materials Science, Alloy Development',
    qualification: 'Ph.D. from IIT Kharagpur',
    email: 'rajesh.tiwari@university.edu',
    phone: '+91-9234567801',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face',
    bio: 'Prof. Tiwari is a materials science expert with focus on developing high-performance alloys for aerospace and automotive applications.',
    rating: 4.9,
    publications: 48,
    students: 26,
    location: 'Kharagpur Campus',
    joinDate: '2003',
    researchInterests: ['Advanced Materials', 'Nanotechnology', 'Corrosion Science']
  },
  {
    id: 15,
    name: 'Dr. Ritu Sharma',
    title: 'Assistant Professor of Architecture',
    department: 'ARCH',
    experience: '5 years',
    specialization: 'Sustainable Architecture, Urban Planning',
    qualification: 'Ph.D. from SPA Delhi',
    email: 'ritu.sharma@university.edu',
    phone: '+91-9345678912',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Sharma specializes in sustainable architecture and urban planning with focus on green building design and smart city development.',
    rating: 4.6,
    publications: 12,
    students: 9,
    location: 'Delhi Campus',
    joinDate: '2019',
    researchInterests: ['Green Buildings', 'Urban Design', 'Climate Responsive Architecture']
  },
  {
    id: 16,
    name: 'Dr. Manoj Gupta',
    title: 'Professor of Food Technology',
    department: 'FT',
    experience: '14 years',
    specialization: 'Food Processing, Food Safety',
    qualification: 'Ph.D. from CFTRI Mysore',
    email: 'manoj.gupta@university.edu',
    phone: '+91-9456789023',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Gupta is an expert in food technology with focus on food processing innovations and food safety management systems.',
    rating: 4.7,
    publications: 28,
    students: 14,
    location: 'Mysore Campus',
    joinDate: '2010',
    researchInterests: ['Food Safety', 'Nutraceuticals', 'Food Packaging']
  },
  {
    id: 17,
    name: 'Dr. Deepika Rao',
    title: 'Associate Professor of Psychology',
    department: 'PSY',
    experience: '8 years',
    specialization: 'Cognitive Psychology, Behavioral Sciences',
    qualification: 'Ph.D. from University of Delhi',
    email: 'deepika.rao@university.edu',
    phone: '+91-9567890134',
    image: 'https://images.unsplash.com/photo-1619946794135-5bc917a27793?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Rao specializes in cognitive psychology and behavioral sciences with research interests in human-computer interaction and user experience.',
    rating: 4.8,
    publications: 19,
    students: 13,
    location: 'Delhi Campus',
    joinDate: '2016',
    researchInterests: ['HCI', 'User Experience', 'Cognitive Modeling']
  },
  {
    id: 18,
    name: 'Prof. Kiran Desai',
    title: 'Professor of Textile Engineering',
    department: 'TE',
    experience: '16 years',
    specialization: 'Smart Textiles, Fiber Technology',
    qualification: 'Ph.D. from NIFT Delhi',
    email: 'kiran.desai@university.edu',
    phone: '+91-9678901245',
    image: '/u.png',
    bio: 'Prof. Desai is a textile engineering expert with focus on smart textiles and sustainable fiber technologies for various industrial applications.',
    rating: 4.7,
    publications: 32,
    students: 21,
    location: 'Surat Campus',
    joinDate: '2008',
    researchInterests: ['Smart Textiles', 'Sustainable Fibers', 'Technical Textiles']
  },
  {
    id: 19,
    name: 'Dr. Abhishek Jain',
    title: 'Assistant Professor of Data Science',
    department: 'DS',
    experience: '4 years',
    specialization: 'Big Data Analytics, Machine Learning',
    qualification: 'Ph.D. from ISI Bangalore',
    email: 'abhishek.jain@university.edu',
    phone: '+91-9789012356',
    image: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Jain is a young researcher specializing in big data analytics and machine learning with focus on real-time data processing systems.',
    rating: 4.6,
    publications: 10,
    students: 8,
    location: 'Bangalore Campus',
    joinDate: '2020',
    researchInterests: ['Big Data', 'Real-time Analytics', 'MLOps']
  },
  {
    id: 20,
    name: 'Dr. Swati Pandey',
    title: 'Professor of Pharmaceutical Sciences',
    department: 'PHAR',
    experience: '13 years',
    specialization: 'Drug Discovery, Pharmacology',
    qualification: 'Ph.D. from NIPER Mohali',
    email: 'swati.pandey@university.edu',
    phone: '+91-9890123467',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face',
    bio: 'Dr. Pandey specializes in drug discovery and pharmacology with extensive research in developing novel therapeutic compounds for various diseases.',
    rating: 4.9,
    publications: 34,
    students: 19,
    location: 'Mohali Campus',
    joinDate: '2011',
    researchInterests: ['Drug Discovery', 'Pharmacokinetics', 'Medicinal Chemistry']
  }
];

const departments = ['All', 'CSE', 'ECE', 'ME', 'CE', 'BT', 'CHE', 'MATH', 'PHY', 'ENV', 'AE', 'IT', 'EE', 'MS', 'MET', 'ARCH', 'FT', 'PSY', 'TE', 'DS', 'PHAR'];

export default function FacultiesPage() {
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [filteredFaculties, setFilteredFaculties] = useState(faculties);

  useEffect(() => {
    let filtered = faculties;
    
    if (selectedDepartment !== 'All') {
      filtered = filtered.filter(faculty => faculty.department === selectedDepartment);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(faculty =>
        faculty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faculty.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faculty.department.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredFaculties(filtered);
  }, [searchTerm, selectedDepartment]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <motion.section 
        className="relative h-[70vh] flex flex-col justify-center items-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.h1 
            className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Meet Our Expert Faculty
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Discover the brilliant minds shaping the future through cutting-edge research and passionate teaching
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-6 text-sm"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Users className="w-4 h-4" />
              <span>20+ Expert Faculty</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Award className="w-4 h-4" />
              <span>500+ Publications</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <BookOpen className="w-4 h-4" />
              <span>15+ Departments</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Search and Filter Section */}
      <motion.section 
        className="py-8 px-4 bg-white/70 backdrop-blur-sm border-b border-gray-200"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search faculty by name, specialization..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="text-gray-600 w-5 h-5" />
              <select
                className="px-4 py-3 border border-gray-300 rounded-xl bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="mt-4 text-center text-gray-600">
            Showing {filteredFaculties.length} of {faculties.length} faculty members
          </div>
        </div>
      </motion.section>

      {/* Faculty Grid */}
      <section className="py-12 px-4">
        <motion.div 
          className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredFaculties.map((faculty) => (
            <motion.div
              key={faculty.id}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-white/50"
              onClick={() => setSelectedFaculty(faculty)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={faculty.image}
                  alt={faculty.name}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-gray-700">
                  {faculty.department}
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{faculty.rating}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {faculty.name}
                </h3>
                <p className="text-sm text-gray-600 mb-2 font-medium">{faculty.title}</p>
                <p className="text-sm text-blue-600 mb-3">{faculty.specialization}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{faculty.experience}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    <span>{faculty.students} students</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {faculty.researchInterests.slice(0, 2).map((interest, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                      {interest}
                    </span>
                  ))}
                  {faculty.researchInterests.length > 2 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                      +{faculty.researchInterests.length - 2}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{faculty.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    <span>{faculty.publications} papers</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {filteredFaculties.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto mb-4" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No faculty found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}
      </section>

      {/* Faculty Detail Modal */}
      <AnimatePresence>
        {selectedFaculty && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFaculty(null)}
          >
            <motion.div
              className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with close button */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 p-6 rounded-t-3xl">
                <button
                  onClick={() => setSelectedFaculty(null)}
                  className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
                
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="relative">
                    <img
                      src={selectedFaculty.image}
                      alt={selectedFaculty.name}
                      className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-white p-2 rounded-full shadow-lg">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold">{selectedFaculty.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedFaculty.name}</h2>
                    <p className="text-lg text-blue-600 font-semibold mb-2">{selectedFaculty.title}</p>
                    <p className="text-gray-600 mb-4">{selectedFaculty.qualification}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600">{selectedFaculty.publications}</div>
                        <div className="text-xs text-gray-600">Publications</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-xl">
                        <div className="text-2xl font-bold text-green-600">{selectedFaculty.students}</div>
                        <div className="text-xs text-gray-600">Students</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600">{selectedFaculty.experience}</div>
                        <div className="text-xs text-gray-600">Experience</div>
                      </div>
                      <div className="text-center p-3 bg-orange-50 rounded-xl">
                        <div className="text-2xl font-bold text-orange-600">{selectedFaculty.joinDate}</div>
                        <div className="text-xs text-gray-600">Joined</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Bio Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Biography
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl">
                    {selectedFaculty.bio}
                  </p>
                </div>

                {/* Research Interests */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-600" />
                    Research Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedFaculty.researchInterests.map((interest, index) => (
                      <span key={index} className="px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Academic Details</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="text-blue-600 mt-1">
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Department</div>
                          <div className="text-gray-600">{selectedFaculty.department}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="text-green-600 mt-1">
                          <Award className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Specialization</div>
                          <div className="text-gray-600">{selectedFaculty.specialization}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="text-purple-600 mt-1">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Location</div>
                          <div className="text-gray-600">{selectedFaculty.location}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="text-blue-600 mt-1">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Email</div>
                          <div className="text-gray-600 break-all">{selectedFaculty.email}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                        <div className="text-green-600 mt-1">
                          <Phone className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">Phone</div>
                          <div className="text-gray-600">{selectedFaculty.phone}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2">
                    <Mail className="w-4 h-4" />
                    Send Email
                  </button>
                  <button className="flex-1 bg-white border-2 border-blue-600 text-blue-600 py-3 px-6 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}