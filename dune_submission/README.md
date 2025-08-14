# Ivory Le Submission

This project is a simple **SCORM-compliant React app** that delivers a video with quiz questions.

**SCORM cloud link for this quiz**: https://app.cloud.scorm.com/sc/InvitationConfirmEmail?publicInvitationId=aabb755a-1f39-4e4d-9f25-45a4d728dcd1

---

## Deployment

To build and upload to SCORM Cloud:

1. Run:
   ```bash
   npm run build
   cd build
   zip -r ../scorm-package.zip .



## How I Built This
I first learned the basics of SCORM—what it is, what it requires, and how courses typically integrate with it.

There are many GitHub repos with expanded examples, but since this project only needed a simple video and quiz, I chose to use React which I’m most familiar with and then gradually integrated SCORM functionality.

##  Helpful Resources
**pipwerks/scorm-api-wrapper**: This wrapper streamlined the process and served as a guide for SCORM functionality, making integration easier.

## App Structure
HomePage: render the videoplayers after it is marked that the video is done watching it will toggle the quiz button

Quiz: render the quizes, logic to calculatate scores. I used this tutorial for the styling (https://www.codevertiser.com/quiz-app-using-reactjs/)

Components: VideoPlayers, Quiz

## Potential for Scaling
The app is divided into reusable components, so scaling is convenient: When we have more videos and questions we can just props them into these components. If we have multiple questiosn or videos in one session we can store them into set of texts questions and array of videos then proceed the same way


## SCORM Integration
I built the app like a standard React project, then slowly added SCORM calls:

1. Session start triggered when the homepage loads

2. Score calculation is only sent back to SCORM upon quiz completion
##  Challenges
Since it was my first time, it was overwhelming how many different approaches exist out there, and it was difficult to pick one. I eventually choosed the scorm api wrapper on github

**Wrapper Compatibility**
The scorm-api-wrapper was built for plain JS, so I had to interact with it through a scorm.js file and bridge communication with my React app through here. Lots of console.log debugging was used here due to limited documentation for this wrapper.

![Not initialized](assets/scorm_not_initialized.png) 

## SCORM Dashboard Updates
At first, SCORM Cloud didn’t reflect scores/times correctly, even though logs showed the correct data was sent.

I discovered the issue: scores were being updated every time the page re-rendered, including when logging out.

This caused duplicate updates and always set the result to be 0/empty/unfinished. I fixed it by only sending updates after the last quiz question.

![Update wrong](assets/multiple_scrom_update.png) 
##  Design
I went on our website and find out ours use the Fortune template on Framer so I decide to style my website with a modern black + neon green highlight theme.

![Website template](assets/template.png) 

##  Conclusion
This was a really fun project, I learned a lot about how LMS systems work behind the scenes. As a user, I always found them interesting, and now I understand what goes into building one.
