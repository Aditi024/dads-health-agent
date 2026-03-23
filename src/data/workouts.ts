import { Workout } from "@/types";

export const workouts: Workout[] = [
  {
    id: "morning-walk",
    title: "Morning Walk",
    emoji: "🚶",
    duration: "20-30 minutes",
    difficulty: "Easy",
    steps: [
      "Wear comfortable shoes and light clothes.",
      "Start with a slow 2-minute warm-up walk.",
      "Walk at a comfortable, brisk pace — you should be able to talk while walking.",
      "Keep your back straight and arms swinging naturally.",
      "Slow down for the last 2 minutes to cool down.",
      "Stretch your legs gently after finishing.",
    ],
    benefit:
      "Walking after meals helps reduce blood sugar spikes. Regular walking strengthens your heart, improves circulation, and lifts your mood. It is the safest and most effective exercise for seniors.",
    safetyNote:
      "Walk on flat, even surfaces. Carry water with you. Stop if you feel dizzy or short of breath. Avoid walking in extreme heat.",
  },
  {
    id: "chair-squats",
    title: "Chair Squats",
    emoji: "🪑",
    duration: "5-10 minutes",
    difficulty: "Easy",
    steps: [
      "Stand in front of a sturdy chair with feet shoulder-width apart.",
      "Hold your arms out in front for balance.",
      "Slowly lower yourself as if sitting down in the chair.",
      "Lightly touch the chair seat, then stand back up.",
      "Repeat 8-10 times. Rest for 30 seconds.",
      "Do 2 sets total.",
    ],
    benefit:
      "Chair squats strengthen your legs and improve balance, reducing the risk of falls. Strong legs also help with daily activities like climbing stairs and getting up from chairs.",
    safetyNote:
      "Use a sturdy chair that won't slide. Hold onto the chair back if needed for balance. Don't go lower than the chair seat. Stop if you feel knee pain.",
  },
  {
    id: "wall-pushups",
    title: "Wall Push-ups",
    emoji: "🧱",
    duration: "5 minutes",
    difficulty: "Easy",
    steps: [
      "Stand facing a wall, about 2 feet away.",
      "Place your palms flat on the wall at shoulder height.",
      "Slowly bend your elbows, leaning towards the wall.",
      "Push back to the starting position.",
      "Repeat 10 times. Rest for 30 seconds.",
      "Do 2 sets.",
    ],
    benefit:
      "Wall push-ups build upper body strength gently — arms, chest, and shoulders. Maintaining upper body strength is important for daily independence and bone health after 60.",
    safetyNote:
      "Keep your feet flat on the floor. Move slowly and steadily. Don't hold your breath — breathe in as you lean in, breathe out as you push back.",
  },
  {
    id: "heel-raises",
    title: "Heel Raises",
    emoji: "🦶",
    duration: "5 minutes",
    difficulty: "Easy",
    steps: [
      "Stand behind a chair, holding the back for balance.",
      "Slowly rise up on your toes as high as comfortable.",
      "Hold for 2-3 seconds.",
      "Slowly lower back down.",
      "Repeat 12-15 times.",
      "Do 2 sets with a 30-second rest between.",
    ],
    benefit:
      "Heel raises strengthen your calf muscles and improve ankle stability. This helps with balance and reduces the risk of falls — especially important as we age.",
    safetyNote:
      "Always hold onto the chair for balance. Rise slowly, don't bounce. Stop if you feel calf cramps.",
  },
  {
    id: "seated-stretching",
    title: "Seated Stretching",
    emoji: "🧘",
    duration: "10 minutes",
    difficulty: "Easy",
    steps: [
      "Sit in a sturdy chair with feet flat on the floor.",
      "Neck stretch: Slowly tilt your head to each side, hold 15 seconds.",
      "Shoulder rolls: Roll shoulders forward 5 times, then backward 5 times.",
      "Seated twist: Place right hand on left knee, gently twist left. Hold 15 seconds. Repeat other side.",
      "Hamstring stretch: Extend one leg straight, reach towards toes. Hold 15 seconds each side.",
      "Ankle circles: Lift one foot and rotate ankle 10 times each direction.",
    ],
    benefit:
      "Stretching keeps your joints flexible, reduces stiffness, and improves range of motion. Regular stretching prevents aches and makes daily movements easier and more comfortable.",
    safetyNote:
      "Stretch gently — never force a stretch. Breathe normally throughout. If any stretch causes pain, stop immediately.",
  },
  {
    id: "arm-circles",
    title: "Arm Circles",
    emoji: "💪",
    duration: "5 minutes",
    difficulty: "Easy",
    steps: [
      "Stand with feet shoulder-width apart.",
      "Extend both arms out to the sides at shoulder height.",
      "Make small circles forward for 15 seconds.",
      "Make small circles backward for 15 seconds.",
      "Increase to medium circles — 15 seconds each direction.",
      "Rest arms. Repeat 2 more times.",
    ],
    benefit:
      "Arm circles improve shoulder mobility and blood circulation to the upper body. They help prevent frozen shoulder — a common issue in seniors.",
    safetyNote:
      "Start with small circles. Don't swing arms forcefully. Lower your arms and rest if you feel shoulder pain.",
  },
  {
    id: "gentle-yoga",
    title: "Gentle Breathing & Yoga",
    emoji: "🧘‍♂️",
    duration: "10-15 minutes",
    difficulty: "Easy",
    steps: [
      "Sit comfortably in a chair or on the floor with support.",
      "Close your eyes. Take 5 deep breaths — in through nose, out through mouth.",
      "Neck rolls: Slowly roll your head in a circle, 3 times each direction.",
      "Cat-Cow (seated): Place hands on knees. Arch back while inhaling, round back while exhaling. Repeat 5 times.",
      "Side stretch: Raise right arm overhead, lean gently to the left. Hold 15 seconds. Switch sides.",
      "End with 2 minutes of quiet deep breathing.",
    ],
    benefit:
      "Gentle yoga and deep breathing lower blood pressure, reduce stress hormones, and improve sleep quality. Even 10 minutes a day makes a significant difference for heart and mental health.",
    safetyNote:
      "Use a chair or wall for support. Never strain or push into painful positions. Focus on breathing, not perfection.",
  },
  {
    id: "ankle-rotations",
    title: "Ankle & Wrist Rotations",
    emoji: "🔄",
    duration: "5 minutes",
    difficulty: "Easy",
    steps: [
      "Sit in a chair with both feet flat on the floor.",
      "Lift your right foot slightly off the floor.",
      "Rotate your ankle clockwise 10 times, then counter-clockwise 10 times.",
      "Switch to left foot and repeat.",
      "Extend both wrists in front of you.",
      "Rotate wrists clockwise 10 times, then counter-clockwise 10 times.",
    ],
    benefit:
      "Joint rotations keep your ankles and wrists flexible, improve circulation to extremities, and help prevent stiffness. Especially helpful if you sit for long periods.",
    safetyNote:
      "Move slowly and gently. If you hear clicking sounds without pain, that's normal. Stop if any rotation causes pain.",
  },
];
