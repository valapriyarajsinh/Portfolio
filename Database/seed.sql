-- Seed file for Portfolio Database
SET FOREIGN_KEY_CHECKS = 0;

-- ==========================================
-- SITE PROFILE
-- ==========================================
TRUNCATE TABLE `site_profile`;
INSERT INTO `site_profile` (`full_name`, `headline`, `short_bio`, `long_bio`, `email`, `github_url`, `linkedin_url`, `location`, `resume_url`) VALUES
('Priyarajsinh Vala', 'Information Technology Student | Full Stack & Desktop App Developer', 'IT Student at Gujarat Technological University passionate about full-stack development, mobile apps, and blockchain technology.', 'I am a driven Information Technology student currently pursuing my Bachelor of Engineering at Shantilal Shah Engineering College, Gujarat Technological University. With a strong academic foundation (7.70 CPI) and a deep passion for software engineering, I specialize in full-stack web and desktop application development, mobile app creation using Flutter, and emerging technologies like Blockchain and Web3.\n\nMy focus is on building secure, efficient, and user-centric digital solutions that bridge the gap between complex problems and seamless experiences. I have built secure applications leveraging smart contracts for election integrity and developed comprehensive library management systems. My journey is fueled by continuous learning and pushing the boundaries of what is possible in the digital age.', 'valapriyarajsinh@gmail.com', 'https://github.com/valapriyarajsinh', 'https://www.linkedin.com/in/valapriyarajsinh/', 'Bhavnagar, Gujarat, India', '/assets/Priyarajsinh_Resume.pdf');

-- ==========================================
-- SKILL CATEGORIES
-- ==========================================
TRUNCATE TABLE `skill_categories`;
INSERT INTO `skill_categories` (`id`, `category_name`, `icon`, `display_order`) VALUES
(1, 'Desktop & Web Backend', 'fa-server', 1),
(2, 'Mobile Development', 'fa-mobile-screen', 2),
(3, 'Frontend Web', 'fa-code', 3),
(4, 'Database & Tools', 'fa-database', 4),
(5, 'Blockchain & Web3', 'fa-link', 5);

-- ==========================================
-- TECHNOLOGIES
-- ==========================================
TRUNCATE TABLE `technologies`;
INSERT INTO `technologies` (`id`, `technology_name`, `technology_slug`, `category_id`, `proficiency`, `sort_order`, `display_order`) VALUES
-- Desktop & Web Backend
(1, 'C#', 'csharp', 1, 85, 1, 1),
(2, '.NET Framework', 'dotnet', 1, 80, 2, 2),
(3, 'Node.js', 'nodejs', 1, 75, 3, 3),
(4, 'Express.js', 'express', 1, 75, 4, 4),
(5, 'Java', 'java', 1, 70, 5, 5),
(6, 'Python', 'python', 1, 75, 6, 6),
-- Mobile
(7, 'Flutter', 'flutter', 2, 90, 1, 1),
(8, 'Dart', 'dart', 2, 85, 2, 2),
(9, 'Android Studio', 'android-studio', 2, 80, 3, 3),
-- Frontend Web
(10, 'HTML5', 'html5', 3, 90, 1, 1),
(11, 'CSS3', 'css3', 3, 85, 2, 2),
(12, 'JavaScript', 'javascript', 3, 80, 3, 3),
(13, 'AngularJS', 'angularjs', 3, 70, 4, 4),
-- Database & Tools
(14, 'MySQL', 'mysql', 4, 85, 1, 1),
(15, 'PostgreSQL', 'postgresql', 4, 75, 2, 2),
(16, 'Firebase', 'firebase', 4, 80, 3, 3),
(17, 'Git & GitHub', 'git', 4, 85, 4, 4),
-- Blockchain & Web3
(18, 'Ethereum', 'ethereum', 5, 75, 1, 1),
(19, 'Solidity', 'solidity', 5, 70, 2, 2),
(20, 'Web3.dart', 'web3dart', 5, 70, 3, 3);

-- ==========================================
-- PROJECT CATEGORIES
-- ==========================================
TRUNCATE TABLE `project_categories`;
INSERT INTO `project_categories` (`id`, `category_name`, `category_slug`, `sort_order`) VALUES
(1, 'Blockchain', 'blockchain', 1),
(2, 'Desktop Applications', 'desktop', 2),
(3, 'Full Stack Web', 'full-stack', 3),
(4, 'Mobile Development', 'mobile', 4);

-- ==========================================
-- PROJECTS
-- ==========================================
TRUNCATE TABLE `projects`;
INSERT INTO `projects` (`id`, `title`, `slug`, `short_description`, `long_description`, `full_description`, `problem_statement`, `solution_summary`, `category_id`, `my_role`, `featured`, `github_url`, `display_order`) VALUES
(1, 'Hogwarts Library - Online Book Buying System', 'hogwarts-library', 'A premium, dark-themed Windows Desktop Application for browsing, selecting, and purchasing books built with C# and .NET WinForms.', 'Hogwarts Library is a comprehensive desktop application allowing users to browse dynamic book catalogs with category filtering, add items to a shopping cart, and securely check out. Built on a three-tier architecture with a responsive UI.', 'Hogwarts Library is a robust C# .NET WinForms application backed by MySQL. It delivers an excellent user experience through its premium dark UI featuring glassmorphism-inspired design.\n\nKey Features:\n- Secure Authentication: Register and login with robust input validation.\n- Dynamic Book Browsing: Fluid grid of featured books with filtering by age group and genre.\n- Interactive Shopping Cart: Add/remove functionality with real-time price calculations.\n- Checkout & Payment: Secure order processing with mocked payment methods.\n- Digital Receipt: Auto-generated bills with itemized breakdowns.\n- User Profile: Detailed order history for users.\n\nAdvantages:\n- Simplified and secure library management.\n- Fast and responsive desktop performance.\n- Comprehensive database integration managing users, books, orders, and cart items.', 'Traditional bookstore applications can be slow, clunky, and lack an intuitive user interface, making book browsing and purchasing tedious for customers.', 'Provides a highly responsive desktop experience with a clean, modern dark UI that seamlessly connects to a secure MySQL database for robust data management, making book purchasing efficient and visually pleasing.', 2, 'Full Stack Developer', 1, 'https://github.com/valapriyarajsinh/HogwartsLibrary', 1),

(2, 'E-Voting System Using Blockchain', 'e-voting-blockchain', 'A highly secure, tamper-proof digital voting platform powered by Flutter, Firebase, and Ethereum Smart Contracts.', 'This blockchain-powered e-voting mobile application eliminates vote tampering and ensures transparency. Built with Flutter, Solidity, and Web3 technologies, it guarantees one vote per voter and immutable voting records.', 'The E-Voting System is a revolutionary application that leverages the Ethereum blockchain to secure the digital election process. By employing smart contracts written in Solidity and integrating them with a Flutter front end, this project ensures absolute transparency and tamper-proofing of votes.\n\nKey Features:\n- Blockchain Verification: Immutable voting records managed through Ethereum Smart Contracts.\n- Secure Authentication: OTP verification and SHA-256 hashing for voter identities.\n- Mobile App Interface: Seamless voting workflow built in Flutter and Dart.\n- Firebase Integration: Used for backend storage and authentication before blockchain commit.\n- Admin & User Modules: Complete election management, candidate registration, and real-time voting history.\n\nAdvantages:\n- One Voter = One Vote guaranteed by smart contract validation.\n- Immutable and tamper-proof voting data.\n- Complete transparency with a verifiable blockchain audit trail.\n- Real-time result generation eliminating human counting errors.', 'Traditional voting systems suffer from severe vulnerabilities including vote manipulation, duplicate voting, lack of transparency, centralization of power, and high operational costs.', 'This platform leverages decentralized blockchain technology to ensure that once a vote is cast, it becomes an immutable record. Smart contracts validate voters, preventing fraud and providing absolute trust and transparency in digital elections.', 1, 'Flutter Developer', 1, 'https://github.com/valapriyarajsinh/Evoting-App', 2);

-- ==========================================
-- PROJECT TECHNOLOGIES
-- ==========================================
TRUNCATE TABLE `project_technologies`;
INSERT INTO `project_technologies` (`project_id`, `technology_id`) VALUES
-- Hogwarts Library
(1, 1),  -- C#
(1, 2),  -- .NET
(1, 14), -- MySQL
-- E-Voting
(2, 7),  -- Flutter
(2, 8),  -- Dart
(2, 16), -- Firebase
(2, 18), -- Ethereum
(2, 19), -- Solidity
(2, 20); -- Web3.dart

-- ==========================================
-- EDUCATION
-- ==========================================
TRUNCATE TABLE `education`;
INSERT INTO `education` (`degree`, `institution`, `university`, `start_year`, `end_year`, `grade`, `description`, `display_order`) VALUES
('B.E. in Information Technology', 'Shantilal Shah Engineering College', 'Gujarat Technological University', '2023', 'Present', '7.70 CPI', 'Pursuing rigorous coursework in software engineering, database management, web development, and algorithms.', 1),
('12th Grade (Science)', 'Vidhyadhish Vidhyasankul', 'GSEB', '2021', '2023', '68.00%', 'Focused on Mathematics, Physics, and Chemistry, establishing strong analytical skills.', 2),
('10th Grade', 'Christ School', 'GSEB', '2020', '2021', '81.67%', 'Completed secondary education with distinction.', 3);

-- ==========================================
-- WORK EXPERIENCE
-- ==========================================
TRUNCATE TABLE `work_experience`;
INSERT INTO `work_experience` (`job_title`, `company`, `location`, `start_date`, `end_date`, `description`, `display_order`) VALUES
('Full Stack Developer Intern', 'LNX Cloud Technology', 'Bhavnagar, Gujarat', 'Aug 2024', 'Aug 2024', 'Completed an intensive 15-day .NET internship. Gained practical experience in Windows Forms development, Visual Studio IDE, event handling, and debugging. Developed a three-tier architecture application (Hogwarts Library) focusing on seamless database integration, application performance, and intuitive user experiences.', 1);

-- ==========================================
-- CERTIFICATIONS
-- ==========================================
TRUNCATE TABLE `certifications`;
INSERT INTO `certifications` (`title`, `issuer`, `issue_date`, `description`, `display_order`) VALUES
('Android app using Kotlin', 'EduPyramids, SINE, IIT Bombay', 'Jun 2026', 'Comprehensive training on modern Android app development.', 1),
('Python for Machine Learning', 'EduPyramids, SINE, IIT Bombay', 'Jun 2026', 'Foundational concepts and practical applications of ML using Python.', 2),
('RDBMS PostgreSQL', 'Spoken Tutorial Project, IIT Bombay', 'Dec 2024', 'In-depth study of relational databases and PostgreSQL administration.', 3),
('Management of Codewave Hackathon', 'Shantilal Shah Engineering College', 'Aug 2025', 'District-level event management certification for Codewave.', 4),
('Codewave Bhavnagar 1.0 Participant', 'Shantilal Shah Engineering College', 'Aug 2025', 'District-level hackathon participation.', 5),
('Techno Quiz', 'Shantilal Shah Engineering College', 'Apr 2024', 'Technical quiz competition certificate.', 6);

-- ==========================================
-- SOCIAL LINKS
-- ==========================================
TRUNCATE TABLE `social_links`;
INSERT INTO `social_links` (`platform`, `url`, `icon`, `display_order`) VALUES
('GitHub', 'https://github.com/valapriyarajsinh', 'fa-brands fa-github', 1),
('LinkedIn', 'https://www.linkedin.com/in/valapriyarajsinh/', 'fa-brands fa-linkedin-in', 2),
('Email', 'mailto:valapriyarajsinh@gmail.com', 'fa-solid fa-envelope', 3);

-- ==========================================
-- NAVIGATION ITEMS
-- ==========================================
TRUNCATE TABLE `navigation_items`;
INSERT INTO `navigation_items` (`label`, `url`, `display_order`) VALUES
('Home', '/', 1),
('Projects', '/projects', 2),
('Skills', '/skills', 3),
('About', '/about', 4),
('Contact', '/contact', 5);

-- ==========================================
-- SITE SETTINGS
-- ==========================================
TRUNCATE TABLE `site_settings`;
INSERT INTO `site_settings` (`setting_key`, `setting_value`) VALUES
('site_title', 'Priyarajsinh Vala — Full Stack & Desktop App Developer'),
('site_description', 'Personal portfolio of Priyarajsinh Vala — IT Student, Full Stack Web Developer, Desktop App Developer, and Blockchain Enthusiast.'),
('footer_text', '© 2026 Priyarajsinh Vala. All rights reserved.'),
('contact_email', 'valapriyarajsinh@gmail.com');

SET FOREIGN_KEY_CHECKS = 1;
