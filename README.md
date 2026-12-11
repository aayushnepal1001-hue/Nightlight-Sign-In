Nightlight — Interactive Sign-In Page & QA Test Suite


Project Overview

Nightlight is an atmospheric, responsive sign-in interface designed with a warm, low-light aesthetic [0.1.1, cite: 2]. Built with semantic HTML, custom CSS animations, and vanilla JavaScript, it features an interactive overhead pull-cord lamp, accessible password visibility controls, and client-side form validation [0.1.1, cite: 1, 2].

Key Features

• Interactive Overhead Lamp & Pull Cord: Clicking either the lamp shade or the pull cord animates the cord and toggles a warm ambient glow across the scene (data-lamp-on="true").
• Accessible Password Toggle: Includes a show / hide button that switches the password field between masked and plain text while updating ARIA attributes (aria-pressed, aria-label) for screen readers [0.1.1, cite: 1].
• Client-Side Form Validation: Prevents blank or invalid submissions using HTML5 constraint validation (checkValidity()) and displays dynamic feedback messages ("A valid email and password are needed." vs. "Welcome back. Opening your room...").
• Responsive & Motion-Safe Design: Adapts cleanly to mobile viewports (max-width: 760px) and respects prefers-reduced-motion system settings.

Technologies Used

• Frontend: HTML5, CSS3 (CSS Variables, Grid, Keyframe Animations, Backdrop Filter), Vanilla JavaScript (DOM Manipulation, Event Listeners, ARIA state management)
• Quality Assurance: Manual Functional Testing, UI/UX Verification, Accessibility (ARIA) Checks, Boundary & Negative Form Testing

QA Test Cases Executed on This Project


Test ID	Feature	Test Scenario	Expected Result	Status
TC_01
	Interactive Lamp	Click the pull cord or lamp shade	Cord animates downward, data-lamp-on toggles to "true", and warm glow illuminates the card.	Pass
TC_02
	Password Toggle	Click the show button inside the Password field	Input type changes from password to text, button label changes to hide, and aria-pressed updates to "true" [0.1.1, cite: 1].	Pass
TC_03
	Negative Validation	Submit the form with empty Email and Password fields	Form blocks submission, triggers browser validity tooltip, and displays "A valid email and password are needed."	Pass
TC_04
	Negative Validation	Enter an invalid email format (e.g., user@) and submit	Validation fails and alerts the user to enter a valid email address.	Pass
TC_05
	Positive Login	Enter a valid email and password and click Enter the room	Form validates successfully and displays "Welcome back. Opening your room..." [0.1.1, cite: 1].	Pass
TC_06
	Responsiveness	Resize viewport below 760px	Layout stacks vertically and repositions the lamp rig without horizontal overflow.	Pass


How to Run Locally

1. Clone or download this repository.
2. Ensure index.html, your CSS file, and your JS file are in the same project folder.
3. Open index.html in any modern web browser.
