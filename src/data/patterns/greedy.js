import { p } from '../helper.js';

export const greedy = {
    id: 'greedy',
    name: 'Greedy',
    cheatSheet: {
      videoUrl: 'https://www.youtube.com/watch?v=2Vxl2HMpt2M',
      summary:
        'Greedy algorithms build a solution step by step by picking the locally optimal choice at each stage to reach a global optimum efficiently. Focus on defining clear greedy criteria and verifying correctness before coding.',
      sections: [
        {
          title: 'Core Concept & Thinking',
          items: [
            {
              label: 'Local vs. Global Optimum',
              text: 'Selecting the best immediate option shrinks the remaining space toward a global goal. Use when local choices do not hurt later feasibility.'
            },
            {
              label: 'Defining Greedy Criteria',
              text: 'Decide what metric to prioritize each step (largest digits, earliest end times, or farthest reach) once the optimization goal is clear.'
            },
            {
              label: 'Proof & Counterintuitive Thinking',
              text: 'Test opposite or edge choices with counterexamples or proof by contradiction whenever greedy correctness is not immediately obvious.'
            },
            {
              label: 'Sorting as a Pre-Step',
              text: 'Ordering elements by value, size, or end time groups data so the next greedy choice can be found in a single pass.'
            }
          ]
        },
        {
          title: 'Common Greedy Patterns',
          items: [
            {
              label: 'Two-List Matching (Assign Cookies)',
              text: 'Sort both lists and match the smallest sufficient resource to each need. Use to maximize satisfied pairs without wasting larger resources.'
            },
            {
              label: 'Boundary & Window Extension (Partition Labels)',
              text: 'Track each character\'s last index to set a minimum partition end, expanding it as inner characters reach further.'
            },
            {
              label: 'Reachability & Jump Windows (Jump Game I & II)',
              text: 'Check backward reachability or track the farthest index per jump window to find feasibility or minimum jumps.'
            },
            {
              label: 'Interval Scheduling by End Time',
              text: 'Sort intervals by finish time and pick the earliest-ending non-overlapping one to leave maximum remaining time.'
            }
          ]
        },
        {
          title: 'Complexity & Pitfalls',
          items: [
            {
              label: 'Linear-Time Efficiency',
              text: 'Many greedy solutions run in O(N) after setup (or O(N log N) with sorting) because they scan elements in a single pass.'
            },
            {
              label: 'Suboptimal Local Choices',
              text: 'Picking an early-starting interval without checking duration can block better outcomes. Always check if early choices constrain future options.'
            },
            {
              label: 'Mountain / Path Traps',
              text: 'Heading straight for a local peak or short step can miss a winding global optimum. Avoid greedy when the space has local traps.'
            },
            {
              label: 'Interdependent Steps',
              text: 'When later decisions heavily depend on earlier states, greedy fails. Switch to dynamic programming for interdependent subproblems.'
            }
          ]
        }
      ]
    },
    problems: [
      {
        id: 'maximum-subarray',
        title: 'Maximum Subarray',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/maximum-subarray/description/',
        image: null,
        definition: 'Given an integer array nums, find the contiguous subarray with the largest sum and return its sum.',
        examples: [
          {
            input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
            output: '6',
            explanation: 'The subarray [4,-1,2,1] has the largest sum 6.'
          },
          {
            input: 'nums = [1]',
            output: '1',
            explanation: 'The subarray [1] has the largest sum 1.'
          },
          {
            input: 'nums = [5,4,-1,7,8]',
            output: '23',
            explanation: 'The subarray [5,4,-1,7,8] has the largest sum 23.'
          }
        ],
        brute: {
          idea: 'Generate every contiguous subarray starting at index i and extending to j, maintaining the running sum and updating maxSum.',
          code: `class Solution {
    public int maxSubArray(int[] nums) {
        int n = nums.length;

        int maxSum = Integer.MIN_VALUE;

        for(int i=0; i<n; i++){
            int sum = 0;

            for(int j=i; j<n; j++){
                sum += nums[j];
                maxSum = Math.max(maxSum, sum);
            }
        }

        return maxSum;
    }
}`,
          time: 'O(N^2)',
          timeDesc: 'O(N²) nested loops checking every contiguous subarray.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        },
        optimal: {
          idea: 'Use Kadane\'s algorithm: accumulate the running sum, update maxSum at every step, and reset sum to 0 whenever it drops below 0 since a negative prefix reduces future sums.',
          code: `class Solution {
    public int maxSubArray(int[] nums) {
        int n = nums.length;

        int maxSum = nums[0];
        int sum = 0;

        for(int i=0; i<n; i++){
            sum += nums[i];
            maxSum = Math.max(maxSum, sum);

            if(sum < 0){
                sum = 0;
            }
        }

        return maxSum;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single pass through the array.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        }
      },
      {
        id: 'jump-game',
        title: 'Jump Game',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/jump-game/description/',
        image: null,
        definition: 'Given an integer array nums where each element represents your maximum jump length at that position, return true if you can reach the last index, or false otherwise.',
        examples: [
          {
            input: 'nums = [2,3,1,1,4]',
            output: 'true',
            explanation: 'Jump 1 step from index 0 to 1, then 3 steps to the last index.'
          },
          {
            input: 'nums = [3,2,1,0,4]',
            output: 'false',
            explanation: 'You will always arrive at index 3, whose maximum jump length is 0, making it impossible to reach the last index.'
          }
        ],
        optimal: {
          idea: 'Track the farthest reachable index (maxIdx) while scanning left to right. If the current index i ever exceeds maxIdx, the position is unreachable so return false; otherwise update maxIdx = Math.max(maxIdx, i + nums[i]).',
          code: `class Solution {
    public boolean canJump(int[] nums) {
        int n = nums.length;

        int maxIdx = 0;

        for(int i=0; i<n; i++){
            if(i > maxIdx){
                return false;
            }

            maxIdx = Math.max(maxIdx, i + nums[i]);
        }

        return true;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single pass through the array.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        }
      },
      {
        id: 'jump-game-ii',
        title: 'Jump Game II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/jump-game-ii/description/',
        image: null,
        definition: 'Given a 0-indexed array nums where each element represents the maximum jump length from that index, return the minimum number of jumps to reach the last index.',
        examples: [
          {
            input: 'nums = [2,3,1,1,4]',
            output: '2',
            explanation: 'Jump 1 step from index 0 to 1, then 3 steps to the last index.'
          },
          {
            input: 'nums = [2,3,0,1,4]',
            output: '2',
            explanation: 'Jump from index 0 to 1, then to the last index.'
          }
        ],
        optimal: {
          idea: 'Maintain the current jump window boundary (currentEnd) and the farthest reachable index seen within it (farthest). Whenever i reaches currentEnd, take a jump and expand currentEnd to farthest.',
          code: `class Solution {
    public int jump(int[] nums) {
        int n = nums.length;
        
        int jumps = 0;
        int currentEnd = 0;
        int farthest = 0;

        for(int i=0; i<n-1; i++){
            farthest = Math.max(farthest, i + nums[i]);

            if(i == currentEnd){
                jumps++;
                currentEnd = farthest; 
            }
        }

        return jumps;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single pass up to n - 2.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        }
      },
      {
        id: 'gas-station',
        title: 'Gas Station',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/gas-station/description/',
        image: null,
        definition: 'Given two integer arrays gas and cost for n gas stations arranged in a circle, return the starting station index to complete the circuit once clockwise, or -1 if impossible.',
        examples: [
          {
            input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]',
            output: '3',
            explanation: 'Start at station 3 (index 3) and travel around the circle 3 -> 4 -> 0 -> 1 -> 2 -> 3 without running out of gas.'
          },
          {
            input: 'gas = [2,3,4], cost = [3,4,3]',
            output: '-1',
            explanation: 'Total gas (9) is less than total cost (10), so no valid starting station exists.'
          }
        ],
        brute: {
          idea: 'Try every station as a starting point and simulate traveling all n steps around the circle using modulo indexing. Return the first start where fuel never drops below 0.',
          code: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int n = gas.length;

        for(int start=0; start<n; start++){
            int fuel = 0;
            boolean isPossible = true;

            for(int step=0; step<n; step++){
                int idx = (start + step) % n;

                fuel += gas[idx] - cost[idx];

                if(fuel < 0){
                    isPossible = false;
                    break;
                }
            }

            if(isPossible){
                return start;
            }
        }

        return -1;
    }
}`,
          time: 'O(N^2)',
          timeDesc: 'O(N²) simulating a full circuit from each starting station.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        },
        optimal: {
          idea: 'First check if totalGas < totalCost (impossible). Otherwise a solution is guaranteed: scan left to right accumulating currentGas, and whenever it drops below 0, reset currentGas to 0 and set start = i + 1.',
          code: `class Solution {
    public int canCompleteCircuit(int[] gas, int[] cost) {
        int n = gas.length;

        int totalGas = 0;
        int totalCost = 0;

        for(int i=0; i<n; i++){
            totalGas += gas[i];
            totalCost += cost[i];
        }

        if(totalCost > totalGas){
            return -1;
        }

        int currentGas = 0;
        int start = 0;

        for(int i=0; i<n; i++){
            currentGas += gas[i] - cost[i];

            if(currentGas < 0){
                start = i+1;
                currentGas = 0;
            }
        }

        return start;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) two linear passes through gas and cost arrays.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space.'
        }
      },
      {
        id: 'partition-labels',
        title: 'Partition Labels',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/partition-labels/description/',
        image: null,
        definition: 'Given a string s, partition it into as many parts as possible so that each letter appears in at most one part, and return a list of integers representing the size of these parts.',
        examples: [
          {
            input: 's = "ababcbacadefegdehijhklij"',
            output: '[9,7,8]',
            explanation: 'The partition is "ababcbaca", "defegde", "hijhklij". Each letter appears in at most one part.'
          },
          {
            input: 's = "eccbbbbdec"',
            output: '[10]',
            explanation: 'All characters overlap within a single partition of length 10.'
          }
        ],
        brute: {
          idea: 'Start each partition at start and repeatedly call s.lastIndexOf() for every character inside the current [start, end] range, expanding end until i catches up.',
          code: `class Solution {
    public List<Integer> partitionLabels(String s) {
        int n = s.length();

        List<Integer> ans = new ArrayList<>();
        int start = 0;

        while(start < n){
            int end = s.lastIndexOf(s.charAt(start));

            int i = start;
            while(i <= end){
                int last = s.lastIndexOf(s.charAt(i));
                end = Math.max(end, last);
                i++;
            }

            ans.add(end - start + 1);
            start = end +1;
        }

        return ans;
    }
}`,
          time: 'O(N^2)',
          timeDesc: 'O(N²) because lastIndexOf scans up to O(N) for each character.',
          space: 'O(1)',
          spaceDesc: 'O(1) auxiliary space excluding the output list.'
        },
        optimal: {
          idea: 'Precompute the last occurrence index of each lowercase letter in an int[26] array. Scan left to right extending end to the farthest last occurrence seen; when i == end, close the partition and record its length.',
          code: `class Solution {
    public List<Integer> partitionLabels(String s) {
        int n = s.length();

        List<Integer> ans = new ArrayList<>();

        int last[] = new int[26];
        for(int i=0; i<n; i++){
            last[s.charAt(i) - 'a'] = i;
        }

        int start = 0;
        int end = 0;

        for(int i=0; i<n; i++){
            end = Math.max(end, last[s.charAt(i) - 'a']);

            if(i == end){
                ans.add(end - start + 1);
                start = i +1;
            }
        }

        return ans;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) two linear passes through the string.',
          space: 'O(1)',
          spaceDesc: 'O(1) fixed-size int[26] array excluding the output list.'
        }
      },
      {
        id: 'valid-parenthesis-string',
        title: 'Valid Parenthesis String',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/valid-parenthesis-string/description/',
        image: null,
        definition: 'Given a string s containing only "(", ")", and "*" (which can represent "(", ")", or an empty string), return true if s is valid.',
        examples: [
          {
            input: 's = "()"',
            output: 'true',
            explanation: 'Simple balanced parentheses.'
          },
          {
            input: 's = "(*)"',
            output: 'true',
            explanation: '"*" can act as an empty string, leaving "()".'
          },
          {
            input: 's = "(*))"',
            output: 'true',
            explanation: '"*" can act as "(" to form "(())".'
          }
        ],
        optimal: {
          idea: 'Track the range [min, max] of possible open "(" counts. On "(", increment both; on ")", decrement both; on "*", decrement min (treat as ")") and increment max (treat as "("). If max < 0 return false, clamp min at 0, and return min == 0 at the end.',
          code: `class Solution {
    public boolean checkValidString(String s) {
        int max = 0;
        int min = 0;

        for(char ch : s.toCharArray()){
            if(ch == '('){
                min++;
                max++;
            } else if(ch == ')'){
                min--;
                max--;
            } else {
                min--;  // ch = )  -> it means we got one closing
                max++;  // ch = (  -> it means got another opening 
            }

            if(max < 0){
                return false;
            }

            min = Math.max(min, 0);
        }

        return min == 0;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single pass through the string.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space for min and max counters.'
        }
      },
      {
        id: 'merge-triplets-to-form-target-triplet',
        title: 'Merge Triplets to Form Target Triplet',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/description/',
        image: null,
        definition: 'Given a 2D array of triplets and a target triplet, return true if you can form target by repeatedly merging any two triplets using element-wise max.',
        examples: [
          {
            input: 'triplets = [[2,5,3],[1,8,4],[1,7,5]], target = [2,7,5]',
            output: 'true',
            explanation: 'Merge [2,5,3] and [1,7,5] using element-wise max to get [2,7,5].'
          },
          {
            input: 'triplets = [[3,4,5],[4,5,6]], target = [3,2,5]',
            output: 'false',
            explanation: 'Both triplets have second element greater than 2, so target cannot be formed.'
          }
        ],
        brute: {
          idea: 'Try each valid triplet that does not overshoot target as a starting point, then merge subsequent valid triplets using element-wise max and check if the result equals target.',
          code: `import java.util.Arrays;

class Solution {
    public boolean mergeTriplets(int[][] triplets, int[] target) {
        int n = triplets.length;

        for (int i = 0; i < n; i++) {
            // Skip if the starting triplet already overshoots target
            if (triplets[i][0] > target[0] || triplets[i][1] > target[1] || triplets[i][2] > target[2]) {
                continue;
            }

            int[] newTriplet = triplets[i].clone();

            // Check the 0-operations case (if triplets[i] is already the target)
            if (Arrays.equals(newTriplet, target)) {
                return true;
            }

            for (int j = i + 1; j < n; j++) {
                // Only merge triplets[j] if it won't overshoot target
                if (triplets[j][0] > target[0] || triplets[j][1] > target[1] || triplets[j][2] > target[2]) {
                    continue;
                }

                for (int k = 0; k < 3; k++) {
                    newTriplet[k] = Math.max(newTriplet[k], triplets[j][k]);
                }

                if (Arrays.equals(newTriplet, target)) {
                    return true;
                }
            }
        }

        return false;
    }
}`,
          time: 'O(N^2)',
          timeDesc: 'O(N²) nested loops trying pairs of non-overshooting triplets.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant space for the cloned 3-element array.'
        },
        optimal: {
          idea: 'Skip any triplet that exceeds target in any coordinate (since merging uses max and can never decrease values). Track three booleans (foundX, foundY, foundZ) for whether each target value is matched among the remaining valid triplets.',
          code: `class Solution {
    public boolean mergeTriplets(int[][] triplets, int[] target) {
        boolean foundX = false;
        boolean foundY = false;
        boolean foundZ = false;

        for(int triplet[] : triplets){
            if(triplet[0] > target[0] || triplet[1] > target[1] || triplet[2] > target[2]){
                continue;
            }

            if (triplet[0] == target[0]) foundX = true;
            if (triplet[1] == target[1]) foundY = true;
            if (triplet[2] == target[2]) foundZ = true;

            if (foundX && foundY && foundZ) {
                return true;
            }
        }

        return false;
    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single pass over all triplets.',
          space: 'O(1)',
          spaceDesc: 'O(1) constant auxiliary space for three boolean flags.'
        }
      },
      {
        id: 'hand-of-straights',
        title: 'Hand of Straights',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/hand-of-straights/description/',
        image: null,
        definition: 'Given an integer array hand and an integer groupSize, return true if the cards can be rearranged into groups of groupSize consecutive cards.',
        examples: [
          {
            input: 'hand = [1,2,3,6,2,3,4,7,8], groupSize = 3',
            output: 'true',
            explanation: 'Rearrange into [1,2,3], [2,3,4], and [6,7,8].'
          },
          {
            input: 'hand = [1,2,3,4,5], groupSize = 4',
            output: 'false',
            explanation: '5 is not divisible by groupSize 4, so it cannot be partitioned.'
          }
        ],
        optimal: {
          idea: 'If hand.length is not divisible by groupSize, return false. Store card frequencies in a sorted TreeMap. Repeatedly start a group from the smallest available key and decrement frequencies for the next groupSize consecutive cards, removing keys that hit 0.',
          code: `class Solution {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if(hand.length % groupSize != 0){
            return false;
        }

        TreeMap<Integer, Integer> countMap = new TreeMap<>();
        for(int card : hand){
            countMap.put(card, countMap.getOrDefault(card, 0) +1);
        }

        while(!countMap.isEmpty()){
            int start = countMap.firstKey();

            for(int i=0; i<groupSize; i++){
                int currCard = start + i;
                int currCount = countMap.getOrDefault(currCard, 0);

                if(currCount == 0){
                    return false;
                }

                countMap.put(currCard, currCount -1);

                if(countMap.get(currCard) == 0){
                    countMap.remove(currCard);
                }
            }
        }
        return true;
    }
}`,
          time: 'O(N log N)',
          timeDesc: 'O(N log N) inserting and decrementing/removing cards in the TreeMap.',
          space: 'O(N)',
          spaceDesc: 'O(N) space for the TreeMap storing card frequencies.'
        }
      },
    ]
  };
