const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static('.'));

/* =========================================
   MongoDB Connection
========================================= */

mongoose.connect(
  process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/portfolio',
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)
.then(() => console.log('MongoDB Connected'))
.catch(err => console.error('DB Connection Error:', err));


/* =========================================
   Personal Profile Schema
========================================= */

const profileSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'M.K. ABISHEK VASANTH'
  },

  dateOfBirth: {
    type: String,
    default: '15 October 2007'
  },

  location: {
    type: String,
    default: 'Perambalur'
  },

  email: {
    type: String,
    default: 'abishekvasanth777@gmail.com'
  },

  phone: {
    type: String,
    default: '7904875017'
  },

  education: {
    degree: {
      type: String,
      default: 'Bachelor of Engineering - Computer Science and Engineering'
    },

    college: {
      type: String,
      default: 'Dhanalakshmi Srinivasan Engineering College'
    },

    department: {
      type: String,
      default: 'Computer Science and Engineering'
    },

    year: {
      type: String,
      default: '2nd Year'
    },

    semester: {
      type: String,
      default: '3rd Semester'
    }
  },

  technicalSkills: {
    programmingLanguages: {
      type: [String],
      default: ['C', 'Java', 'Python']
    },

    tools: {
      type: [String],
      default: [
        'Canva',
        'Visual Studio',
        'GitHub',
        'Microsoft Office',
        'PowerPoint',
        'Excel'
      ]
    }
  },

  softSkills: {
    type: [String],
    default: [
      'Problem Solving',
      'Logical Thinking',
      'Typewriting',
      'Stress Management'
    ]
  },

  workshopsAndCertifications: {
    type: [String],
    default: [
      'NIT Workshop',
      'C Certification',
      'Python Certification',
      'Technical Workshops',
      'Symposium Participation',
      '8+ Certificates'
    ]
  },

  projectExperience: {
    type: [String],
    default: [
      'Prototype Building'
    ]
  },

  professionalExperience: {
    type: String,
    default:
      'Currently seeking opportunities to gain professional experience through internships, projects, workshops, and real-world development opportunities.'
  },

  interests: {
    type: [String],
    default: [
      'Gaming',
      'Reading'
    ]
  },

  strengths: {
    type: [String],
    default: [
      'Problem Solving',
      'Logical Thinking',
      'Individuality and Personality',
      'Willingness to Learn',
      'Continuous Self-Improvement'
    ]
  },

  careerObjective: {
    type: String,
    default:
      'To build a successful career in Web Development and Full-Stack Development by continuously improving technical knowledge, working on real-world projects, and learning modern technologies.'
  },

  professionalGoal: {
    type: String,
    default:
      'Keep building myself and my career.'
  }
});


const Profile = mongoose.model('Profile', profileSchema);


/* =========================================
   Project Schema
========================================= */

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  techStack: {
    type: [String],
    default: []
  },

  link: {
    type: String,
    default: ''
  }
});


const Project = mongoose.model('Project', projectSchema);


/* =========================================
   PROFILE API ROUTES
========================================= */

/* Get Profile */

app.get('/api/profile', async (req, res) => {
  try {

    let profile = await Profile.findOne();

    /*
      If profile does not exist, create one
      automatically using the default details.
    */

    if (!profile) {
      profile = await Profile.create({});
    }

    res.json(profile);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
});


/* Create / Update Profile */

app.post('/api/profile', async (req, res) => {
  try {

    let profile = await Profile.findOne();

    if (profile) {

      profile = await Profile.findByIdAndUpdate(
        profile._id,
        req.body,
        {
          new: true,
          runValidators: true
        }
      );

    } else {

      profile = new Profile(req.body);
      await profile.save();

    }

    res.status(201).json(profile);

  } catch (err) {

    res.status(400).json({
      error: err.message
    });

  }
});


/* =========================================
   PROJECT
