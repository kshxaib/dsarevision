import { p } from '../helper.js';

export const dynamicProgramming = {
  id: 'dynamic-programming',
  name: 'Dynamic Programming',
  cheatSheet: {
    videoUrl: 'https://www.youtube.com/watch?v=FVPUVI3xk_I',
    summary:
      'Dynamic Programming saves computed states so overlapping subproblems are never recomputed. Recognizing the 6 core interview DP patterns lets you derive transitions logically instead of memorizing formulas.',
    sections: [
      {
        title: 'Core DP Steps',
        items: [
          {
            label: 'Check DP Conditions',
            text: 'Look for multiple subproblems, overlapping subproblems, and decision choices like pick or skip.'
          },
          {
            label: 'Memoization vs. Tabulation',
            text: 'Cache recursive calls top-down (memoization) or fill a DP table iteratively bottom-up (tabulation).'
          },
          {
            label: 'Define State & Transitions',
            text: 'Express the current state using earlier states or index moves, e.g. dp[i] = dp[i-1] + dp[i-2] or take/skip in Knapsack.'
          }
        ]
      },
      {
        title: 'Main DP Patterns',
        items: [
          {
            label: '1D & 2D / Grid DP',
            text: '1D moves across an array (Climbing Stairs, House Robber). 2D/Grid tracks (row, col) combining allowed directions (Unique Paths, Min Path Sum).'
          },
          {
            label: 'DP on Strings',
            text: 'Use two pointers (i, j) to match characters or branch on mismatches (LCS, LPS, LIS, Edit Distance).'
          },
          {
            label: 'DP on Intervals (MCM)',
            text: 'Split a range at every partition point k and combine subproblem results (Burst Balloons, Matrix Chain Multiplication).'
          },
          {
            label: 'DP on Trees & Knapsack',
            text: 'Trees pair DFS with pick/not-pick (House Robber III). Knapsack decides include/skip under capacity (0/1, Unbounded, Coin Change, Subset Sum).'
          }
        ]
      },
      {
        title: 'Complexity & Common Mistakes',
        items: [
          {
            label: 'Avoiding Recomputation',
            text: 'Caching overlapping calls prevents redundant exponential work; state representation (1D vs. 2D) determines space usage.'
          },
          {
            label: 'Capacity & Bounded Constraints',
            text: 'Skip items whose weight exceeds remaining capacity, and clearly distinguish 0/1 (single use) from unbounded (reuse) choices.'
          },
          {
            label: 'Avoiding Greedy Traps',
            text: 'Picking a greedy-looking option early can miss a better total—always compare pick vs. skip branches.'
          }
        ]
      }
    ]
  },
  problems: [
    p('Climbing Stairs', 'Easy', 'Count the number of ways to climb n stairs (1 or 2 steps at a time).'),
    p('Min Cost Climbing Stairs', 'Easy', 'Find the minimum cost to reach the top of the stairs.'),
    p('House Robber', 'Medium', 'Find maximum money robbing non-adjacent houses.'),
    p('House Robber II', 'Medium', 'House robber problem but houses are in a circle.'),
    p('Decode Ways', 'Medium', 'Count ways to decode a digit string into letters (A=1...Z=26).'),
    p('Maximum Product Subarray', 'Medium', 'Find the contiguous subarray with the largest product.'),
    p('Coin Change', 'Medium', 'Find the fewest coins needed to make up a given amount.'),
    p('Coin Change II', 'Medium', 'Count the number of ways to make an amount with given coins.'),
    p('Partition Equal Subset Sum', 'Medium', 'Check if an array can be partitioned into two equal-sum subsets.'),
    p('Target Sum', 'Medium', 'Count ways to assign +/- signs to elements to reach a target sum.'),
    p('Unique Paths', 'Medium', 'Count unique paths from top-left to bottom-right in a grid.'),
    p('Longest Increasing Path in a Matrix', 'Hard', 'Find the longest increasing path in a 2D matrix.'),
    p('Longest Increasing Subsequence', 'Medium', 'Find the length of the longest strictly increasing subsequence.'),
    p('Longest Common Subsequence', 'Medium', 'Find the length of the longest common subsequence of two strings.'),
    p('Interleaving String', 'Medium', 'Check if s3 is formed by interleaving s1 and s2.'),
    p('Distinct Subsequences', 'Hard', 'Count distinct subsequences of s that equal t.'),
    p('Edit Distance', 'Medium', 'Find minimum operations to convert one string to another.'),
    p('Palindromic Substrings', 'Medium', 'Count the total number of palindromic substrings.'),
    p('Longest Palindromic Substring', 'Medium', 'Find the longest palindromic substring.'),
    p('Best Time to Buy and Sell Stock with Cooldown', 'Medium', 'Maximum profit with a cooldown period after selling.'),
    p('Word Break', 'Medium', 'Check if a string can be segmented into dictionary words.'),
    p('Burst Balloons', 'Hard', 'Find maximum coins collected by strategically bursting balloons.'),
    p('Regular Expression Matching', 'Hard', 'Implement regex matching with "." and "*" support.'),
  ]
};

