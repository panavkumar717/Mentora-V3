export interface Problem {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  icon: string;
  tags: string[];
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  solutionCode: string;
  editorialText: string;
  testCases: { input: string; output: string; expected: string }[];
}

export const CATEGORIES = [
  { id: 'data-structures', name: 'Data Structures', icon: '🔀', color: 'emerald' },
  { id: 'dynamic-programming', name: 'Dynamic Programming', icon: '🧱', color: 'blue' },
  { id: 'graph-algorithms', name: 'Graph Algorithms', icon: '🧬', color: 'purple' },
  { id: 'string-manipulation', name: 'String Manipulation', icon: '🔤', color: 'amber' },
  { id: 'greedy-algorithms', name: 'Greedy Algorithms', icon: '⚡', color: 'teal' },
  { id: 'binary-search', name: 'Binary Search', icon: '🔍', color: 'rose' }
];

export const PROBLEMS_DB: Record<string, Problem> = {
  'two-sum': {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Data Structures',
    icon: '🔀',
    tags: ['Array', 'Hash Table'],
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      { input: 'nums = [3,3], target = 6', output: '[0,1]' }
    ],
    constraints: [
      '2 <= nums.length <= 10⁴',
      '-10⁹ <= nums[i] <= 10⁹',
      '-10⁹ <= target <= 10⁹',
      'Only one valid answer exists.'
    ],
    solutionCode: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hash_map = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in hash_map:
                return [hash_map[complement], i]
            hash_map[num] = i
        return []`,
    editorialText: `### Approach: One-Pass Hash Table

Instead of scanning the array twice (or using nested loops with O(N²) time), we can iterate through the array once. For each element \`nums[i]\`, we calculate its complement (\`target - nums[i]\`). We check if this complement already exists in our Hash Table:

1. **If it exists**: We have found the solution! Return \`[hash_map[complement], i]\`.
2. **If not**: Insert \`nums[i]\` with its index \`i\` into the Hash Table.

#### Complexity:
- **Time Complexity:** O(N) — We traverse the list containing N elements only once. Hash table lookup is O(1).
- **Space Complexity:** O(N) — The extra space required depends on the number of items stored in the hash table.`,
    testCases: [
      { input: 'nums = [2,7,11,15]\ntarget = 9', output: '[0, 1]', expected: '[0, 1]' },
      { input: 'nums = [3,2,4]\ntarget = 6', output: '[1, 2]', expected: '[1, 2]' },
      { input: 'nums = [3,3]\ntarget = 6', output: '[0, 1]', expected: '[0, 1]' }
    ]
  },
  'climbing-stairs': {
    id: 'climbing-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    category: 'Dynamic Programming',
    icon: '🧱',
    tags: ['Math', 'Dynamic Programming', 'Memoization'],
    description: 'You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
    examples: [
      { input: 'n = 2', output: '2', explanation: '1. 1 step + 1 step\n2. 2 steps' },
      { input: 'n = 3', output: '3', explanation: '1. 1 step + 1 step + 1 step\n2. 1 step + 2 steps\n3. 2 steps + 1 step' }
    ],
    constraints: ['1 <= n <= 45'],
    solutionCode: `class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2: return n
        one, two = 1, 2
        for _ in range(3, n + 1):
            one, two = two, one + two
        return two`,
    editorialText: `### Approach: Fibonacci Pattern DP

To reach step \`n\`, you can come from step \`n-1\` or \`n-2\`. Thus \`dp[n] = dp[n-1] + dp[n-2]\`.

#### Complexity:
- **Time Complexity:** O(N)
- **Space Complexity:** O(1)`,
    testCases: [
      { input: 'n = 2', output: '2', expected: '2' },
      { input: 'n = 3', output: '3', expected: '3' },
      { input: 'n = 5', output: '8', expected: '8' }
    ]
  },
  'course-schedule': {
    id: 'course-schedule',
    title: 'Course Schedule',
    difficulty: 'Medium',
    category: 'Graph Algorithms',
    icon: '🧬',
    tags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    description: 'There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [a, b]` indicates that you must take course `b` first if you want to take course `a`. Return `true` if you can finish all courses. Otherwise, return `false`.',
    examples: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', explanation: 'You can take course 0 then course 1.' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', explanation: 'Cycle detected between course 0 and 1.' }
    ],
    constraints: [
      '1 <= numCourses <= 2000',
      '0 <= prerequisites.length <= 5000'
    ],
    solutionCode: `class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        adj = {i: [] for i in range(numCourses)}
        for crs, pre in prerequisites:
            adj[crs].append(pre)
        
        visit = set()
        def dfs(crs):
            if crs in visit: return False
            if adj[crs] == []: return True
            visit.add(crs)
            for pre in adj[crs]:
                if not dfs(pre): return False
            visit.remove(crs)
            adj[crs] = []
            return True
            
        for crs in range(numCourses):
            if not dfs(crs): return False
        return True`,
    editorialText: `### Approach: Topological Sort via DFS Cycle Detection

Represent course prerequisites as a directed graph. Detect if any cycle exists in the graph using DFS recursion stack tracking.

#### Complexity:
- **Time Complexity:** O(V + E)
- **Space Complexity:** O(V + E)`,
    testCases: [
      { input: 'numCourses = 2, prerequisites = [[1,0]]', output: 'true', expected: 'true' },
      { input: 'numCourses = 2, prerequisites = [[1,0],[0,1]]', output: 'false', expected: 'false' }
    ]
  },
  'valid-anagram': {
    id: 'valid-anagram',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    category: 'String Manipulation',
    icon: '🔤',
    tags: ['String', 'Hash Table', 'Sorting'],
    description: 'Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word formed by rearranging the letters of a different word using all the original letters exactly once.',
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: 'true' },
      { input: 's = "rat", t = "car"', output: 'false' }
    ],
    constraints: [
      '1 <= s.length, t.length <= 5 * 10⁴',
      's and t consist of lowercase English letters.'
    ],
    solutionCode: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for char in s:
            count[char] = count.get(char, 0) + 1
        for char in t:
            if char not in count or count[char] == 0:
                return False
            count[char] -= 1
        return True`,
    editorialText: `### Approach: Frequency Counter

Compare character frequency counts using a hash map or 26-element array. If lengths differ, return \`false\` immediately. Increment frequencies for \`s\` and decrement for \`t\`.

#### Complexity:
- **Time Complexity:** O(N)
- **Space Complexity:** O(1) — At most 26 lowercase English letters.`,
    testCases: [
      { input: 's = "anagram", t = "nagaram"', output: 'true', expected: 'true' },
      { input: 's = "rat", t = "car"', output: 'false', expected: 'false' }
    ]
  },
  'jump-game': {
    id: 'jump-game',
    title: 'Jump Game',
    difficulty: 'Medium',
    category: 'Greedy Algorithms',
    icon: '⚡',
    tags: ['Array', 'Dynamic Programming', 'Greedy'],
    description: 'You are given an integer array `nums`. You are initially positioned at the array\'s first index, and each element in the array represents your maximum jump length at that position. Return `true` if you can reach the last index, or `false` otherwise.',
    examples: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', explanation: 'Jump 1 step from index 0 to 1, then 3 steps to the last index.' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', explanation: 'You will always arrive at index 3 no matter what. Its max jump length is 0.' }
    ],
    constraints: ['1 <= nums.length <= 10⁴', '0 <= nums[i] <= 10⁵'],
    solutionCode: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        goal = len(nums) - 1
        for i in range(len(nums) - 1, -1, -1):
            if i + nums[i] >= goal:
                goal = i
        return goal == 0`,
    editorialText: `### Approach: Backward Greedy Goal Tracking

Start from the end goal index and iterate backwards. If position \`i + nums[i]\` can reach or exceed current \`goal\`, shift \`goal\` to \`i\`. Finally check if \`goal == 0\`.

#### Complexity:
- **Time Complexity:** O(N)
- **Space Complexity:** O(1)`,
    testCases: [
      { input: 'nums = [2,3,1,1,4]', output: 'true', expected: 'true' },
      { input: 'nums = [3,2,1,0,4]', output: 'false', expected: 'false' }
    ]
  },
  'binary-search': {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    category: 'Binary Search',
    icon: '🔍',
    tags: ['Array', 'Binary Search'],
    description: 'Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`. If `target` exists, then return its index. Otherwise, return `-1`.',
    examples: [
      { input: 'nums = [-1,0,3,5,9,12], target = 9', output: '4', explanation: '9 exists in nums and its index is 4' },
      { input: 'nums = [-1,0,3,5,9,12], target = 2', output: '-1', explanation: '2 does not exist in nums so return -1' }
    ],
    constraints: [
      '1 <= nums.length <= 10⁴',
      'All integers in nums are unique.',
      'nums is sorted in ascending order.'
    ],
    solutionCode: `class Solution:
    def search(self, nums: List[int], target: int) -> int:
        left, right = 0, len(nums) - 1
        while left <= right:
            mid = (left + right) // 2
            if nums[mid] == target:
                return mid
            elif nums[mid] < target:
                left = mid + 1
            else:
                right = mid - 1
        return -1`,
    editorialText: `### Approach: Standard Binary Search

Maintain pointers \`left\` and \`right\`. Calculate \`mid\`. Halve search space on every iteration.

#### Complexity:
- **Time Complexity:** O(log N)
- **Space Complexity:** O(1)`,
    testCases: [
      { input: 'nums = [-1,0,3,5,9,12]\ntarget = 9', output: '4', expected: '4' },
      { input: 'nums = [-1,0,3,5,9,12]\ntarget = 2', output: '-1', expected: '-1' }
    ]
  }
};

export const LANGUAGE_TEMPLATES: Record<string, Record<string, string>> = {
  Python3: {
    'two-sum': `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        num_map = {}\n        for i, num in enumerate(nums):\n            complement = target - num\n            if complement in num_map:\n                return [num_map[complement], i]\n            num_map[num] = i\n        return []`,
    'climbing-stairs': `class Solution:\n    def climbStairs(self, n: int) -> int:\n        a, b = 1, 1\n        for _ in range(n):\n            a, b = b, a + b\n        return a`,
    'course-schedule': `class Solution:\n    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:\n        # DFS Graph cycle check\n        pass`,
    'valid-anagram': `class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        return sorted(s) == sorted(t)`,
    'jump-game': `class Solution:\n    def canJump(self, nums: List[int]) -> bool:\n        goal = len(nums) - 1\n        for i in range(len(nums) - 1, -1, -1):\n            if i + nums[i] >= goal:\n                goal = i\n        return goal == 0`,
    'binary-search': `class Solution:\n    def search(self, nums: List[int], target: int) -> int:\n        l, r = 0, len(nums) - 1\n        while l <= r:\n            m = (l + r) // 2\n            if nums[m] == target: return m\n            elif nums[m] < target: l = m + 1\n            else: r = m - 1\n        return -1`
  },
  'C++': {
    'two-sum': `#include <vector>\n#include <unordered_map>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> mp;\n        for (int i = 0; i < nums.size(); i++) {\n            int comp = target - nums[i];\n            if (mp.count(comp)) return {mp[comp], i};\n            mp[nums[i]] = i;\n        }\n        return {};\n    }\n};`
  },
  Java: {
    'two-sum': `import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) {\n                return new int[] { map.get(comp), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}`
  },
  JavaScript: {
    'two-sum': `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (map.has(comp)) return [map.get(comp), i];\n        map.set(nums[i], i);\n    }\n    return [];\n};`
  }
};
