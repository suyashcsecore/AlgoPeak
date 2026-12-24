import TiltCard from '../components/cards/TiltCard.jsx';
import TextRewind from '../components/effects/TextRewind.jsx';
import PracticeCodeBlock from '../components/code-block/PracticeCodeBlock.jsx';

const problems = [
  {
    id: 'two-sum',
    title: 'Two Sum',
    preview: 'Find the indices of two numbers that add up to a target.',
    starter: {
      python: 'def two_sum(nums, target):\n    # Write your solution here.\n    pass\n',
      cpp: '#include <vector>\n\nstd::vector<int> twoSum(const std::vector<int>& nums, int target) {\n  // Write your solution here.\n  return {};\n}\n',
      javascript: 'function twoSum(nums, target) {\n  // Write your solution here.\n}\n',
      java: 'class Solution {\n  public int[] twoSum(int[] nums, int target) {\n    // Write your solution here.\n    return new int[0];\n  }\n}\n',
    },
    description:
      'Given an array of integers and a target, return the indices of two distinct elements whose sum equals the target. Assume there is exactly one solution.',
  },
  {
    id: 'contains-duplicate',
    title: 'Contains Duplicate',
    preview: 'Check whether any number appears more than once in an array.',
    starter: {
      python: 'def contains_duplicate(nums):\n    # Write your solution here.\n    pass\n',
      cpp: '#include <vector>\n\nbool containsDuplicate(const std::vector<int>& nums) {\n  // Write your solution here.\n  return false;\n}\n',
      javascript: 'function containsDuplicate(nums) {\n  // Write your solution here.\n}\n',
      java: 'class Solution {\n  public boolean containsDuplicate(int[] nums) {\n    // Write your solution here.\n    return false;\n  }\n}\n',
    },
    description: 'Given an array of integers, determine whether any value appears more than once.',
  },
];

export default function ProblemsPage() {
  return (
    <main className="problems-page">
      <section className="practice wrap" aria-labelledby="practice-title">
        <TextRewind id="practice-title">Practice problems</TextRewind>
        <p>Pick a problem and try an approach before looking up a hint.</p>
        <div className="problem-cards">
          {problems.map(({ id, title, description, starter, preview }, index) => (
            <TiltCard key={id} accent={index === 0 ? 'cyan' : 'violet'}>
              <details>
                <summary className="problem-card-summary">
                  <span className="problem-card-labels">
                    <span className="problem-card-difficulty">Easy</span>
                    <span className="problem-card-topic">Hash tables</span>
                  </span>
                  <span className="problem-card-heading">
                    <span className="problem-card-title">{title}</span>
                    <span className="problem-card-preview">{preview}</span>
                  </span>
                  <span className="problem-card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </summary>
                <p>{description}</p>
                <PracticeCodeBlock problemId={id} title={title} starter={starter} />
              </details>
            </TiltCard>
          ))}
        </div>
      </section>
    </main>
  );
}
