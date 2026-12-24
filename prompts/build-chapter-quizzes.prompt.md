# Flutter Journey — Chapter Quizzes Implementation

## 1. Role & Objective

Act as a senior full-stack engineer, UI/UX designer, and Flutter instructor. Add a Vietnamese multiple-choice quiz to the end of each of the eight existing learning stages in Flutter Journey. Give learners feedback they can use to review the relevant lessons.

## 2. Mandatory Skills

- Planning and architecture. Apply `brainstorming` when refining requirements and identifying tradeoffs.
- UI design. Apply `ui-ux-pro-max` and `unslop` when adapting the existing interface.
- Implementation. Apply `next-best-practices` and `vercel-react-best-practices` to App Router boundaries, client state, and interaction.
- Quality assurance. Apply `webapp-testing` and `web-design-guidelines` during validation. Use `qskill-systematic-debugging` for defects that need investigation.
- Final verification. Apply `verification-before-completion` before reporting results.

Read each relevant `SKILL.md` and follow the applicable workspace instructions. Report missing skills and continue with available guidance. Use project instructions to resolve conflicts.

## 3. Execution Instructions

- Read `docs/chapter-quizzes-plan.md`, `AGENTS.md`, `package.json`, the curriculum, and the current lesson and roadmap components.
- Work in the existing app on `feat/chapter-quizzes`. Confirm that the checkout includes the expanded Vietnamese theory before writing quiz content.
- Follow `AGENTS.md` and read the relevant docs bundled with the installed Next.js version before editing code. Use pnpm and existing libraries.
- Go from a working Fundamentals quiz to the complete set of eight quizzes. Finish the source code, content, validation, and documentation.

## 4. Technology Stack

Use the current Next.js App Router, TypeScript, Tailwind CSS, CSS variables, shadcn/ui components, Lucide React, and Zod. Store quiz best scores locally with browser storage. The quiz must work with or without Supabase configuration.

## 5. Architecture

- Create a quiz feature under `src/features/quizzes/` with separate content, validation and scoring, browser storage, and UI.
- Create `/quiz/[stageId]` under the dashboard layout. Resolve stages with the existing curriculum and use the app's 404 behavior for unknown IDs.
- Render the shell and load public question data on the server. Use a Client Component for selections and navigation. Keep the answer key and scoring logic in server-only modules. Send only the question ID, prompt, and choices before submission.
- Use a Server Action or Route Handler to validate and score an attempt. Reuse the existing dashboard, theme, buttons, and lesson links.

## 6. UI/UX Design

- Use the existing Flutter Journey styles and dashboard layout. Include the stage title, question number, answered count, options, and navigation. Show clear focus and selection states and support keyboard navigation with semantic radio groups.
- Use Vietnamese labels such as **Câu trước**, **Câu tiếp theo**, **Nộp bài**, **Làm lại**, and **Xem lại bài học**. Show why the submit button is unavailable while a question is unanswered.
- Show the score and review in order. Indicate correct and incorrect answers with text as well as color. Keep long options readable at narrow widths and support both themes.

## 7. Roadmap and Lesson Entry Points

- Put **Trắc nghiệm cuối chặng** in each roadmap stage card as a separate action. Keep the action available when the card is collapsed. Apply existing search and filter behavior to the visibility of the stage card.
- Show the same action after the final lesson of every stage, including the final stage. Preserve previous and next lesson behavior and the existing completion dialog.
- Allow direct navigation to any quiz. The quiz must neither change lesson completion nor gate later lessons.

## 8. Curriculum and Question Content

Implement exactly one quiz per current stage with 10 questions each. Take the stage titles and stable IDs from `src/features/lessons/curriculum.ts`.

| Stage | Stage ID |
| --- | --- |
| Flutter Fundamentals | `fundamentals` |
| UI & Layout | `ui-layout` |
| Interaction & Navigation | `interaction-navigation` |
| State Management & Hooks | `state-management` |
| Clean Architecture | `clean-architecture` |
| Networking & Storage | `networking-storage` |
| Native Integration | `native-integration` |
| Testing & Production | `testing-production` |

Each question must have four distinct choices, one unambiguously correct answer, a short explanation in Vietnamese, and a linkable lesson ID from its stage. Cover every lesson in the stage at least once. Ground questions in the existing theory and check technical explanations against the official references used by the lessons. Mix concept questions with short scenarios, write plausible incorrect choices, and vary the position of the correct answers.

## 9. Attempt Flow and Scoring

1. Open the quiz and see the first question. Keep each selection when moving between questions.
2. Enable submission when every question is answered. Prevent duplicate submission while a request is pending.
3. Score one point per correct answer. Return the total correct, total questions, and each question's selected choice, correct choice, explanation, and lesson link. Show the score as a count and percentage.
4. Offer **Làm lại** to clear the current attempt and restart from question one. Keep the best score.
5. Preserve selections when submitting fails. Display an error with an available retry. A storage failure may prevent saving the best score, but must still show the result.

## 10. Data Models and Validation

Define types for quiz, public question, answer choice, submission, result, and saved best score. Use stable question and choice IDs. Associate the quiz with a stage ID and each question with a lesson ID.

Validate that the curriculum has exactly one quiz per stage, question IDs are unique within each quiz, choice IDs are unique per question, every answer refers to a valid choice, and every lesson reference belongs to its stage. Check that every stage lesson is represented and that each quiz has 10 questions. For submissions, reject unknown stages, duplicate or missing question IDs, and choices that do not belong to their question. Derive all scores on the server.

## 11. Persistence Strategy

- Use a versioned LocalStorage key for quizzes, separate from lesson progress and JSON backup. Separate best scores for guests and each signed-in account, using the existing safe account identifier and respecting session initialization.
- Persist best score and number of questions per stage. Keep draft answers and current review in memory. Refresh starts a new attempt and shows the best score once its storage scope is known.
- Treat invalid data as empty quiz storage. Handle unavailable storage gracefully. Clearly say that best scores are saved on this browser. Cloud sync, timers, leaderboards, and quiz requirements for unlocking content are outside this version.

## 12. Quality Requirements

Use accessible labels and focus states, semantic form controls, predictable back navigation, and visible loading and error messages. Keep answer keys out of public response data until a valid attempt is scored. Preserve lesson status, recommendation, notes, Auth, JSON backup, and DartPad behavior. Reuse existing dependencies and add no new service requirements for deployment.

## 13. Implementation Phases

1. Inspect the repo and implement the Fundamentals question set with its route and scoring contract.
2. Finish the attempt, result, local storage, and navigation flows. Confirm keyboard and mobile behavior with one stage.
3. Add the remaining seven quizzes. Review all 80 answers, explanations, and lesson references.
4. Validate the finished feature and document how to maintain the question bank.

## 14. Validation

- Run `pnpm lint`, `pnpm exec next typegen`, `pnpm exec tsc --noEmit`, and `pnpm build`.
- Check 8 routes and 80 valid questions, stage coverage, invalid routes, and valid and invalid scoring requests.
- Verify entry points, back/next navigation within a quiz, changing an answer, incomplete submission, grading, review links, retry, and best score after refresh. Verify that a lower retake score does not replace a higher one.
- Check keyboard access, mobile widths, light and dark themes, local storage failure, and separation between guest and signed-in scores. Verify that the lesson progress count does not change when taking a quiz.

## 15. Final Deliverables

Deliver the working quiz feature and all 80 reviewed questions in the existing repository. Update the README with the quiz entry points, the browser storage behavior, and instructions for adding or updating questions. Report the implemented scope and verification results.
