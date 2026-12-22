import { p } from '../helper.js';

export const intervals = {
    id: 'intervals',
    name: 'Intervals',
    problems: [
      {
        id: 'meeting-rooms',
        title: 'Meeting Rooms',
        difficulty: 'Easy',
        leetcodeUrl: 'https://neetcode.io/problems/meeting-schedule/question?list=neetcode150',
        image: null,
        definition: 'Given an array of meeting time intervals consisting of start and end times, determine if a person can attend all meetings without any overlap.',
        examples: [
          {
            input: 'intervals = [(0,30),(5,10),(15,20)]',
            output: 'false',
            explanation: '(0,30) overlaps with (5,10) and (15,20), so the person cannot attend all meetings.'
          },
          {
            input: 'intervals = [(5,8),(9,15)]',
            output: 'true',
            explanation: 'There is no overlap between the meetings.'
          }
        ],
        optimal: {
          idea: 'Sort all intervals by their start time. Then scan consecutive pairs: if any meeting starts before the previous one ends (curr.start < prev.end), there is an overlap so return false.',
          code: `class Solution {
    public boolean canAttendMeetings(List<Interval> intervals) {
        Collections.sort(intervals, (a, b) -> a.start - b.start);

        for(int i=1; i<intervals.size(); i++){
            if(intervals.get(i).start < intervals.get(i-1).end){
                return false;
            }
        }

        return true;
    }
}`,
          time: 'O(N log N)',
          timeDesc: 'O(N log N) sorting intervals by start time, followed by an O(N) linear scan.',
          space: 'O(1)',
          spaceDesc: 'O(1) auxiliary space (excluding sorting stack overhead).'
        }
      },
      {
        id: 'merge-intervals',
        title: 'Merge Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/description/',
        image: null,
        definition: 'Given an array of intervals [start, end], merge all overlapping intervals and return an array of the non-overlapping intervals that cover all input intervals.',
        examples: [
          {
            input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]',
            output: '[[1,6],[8,10],[15,18]]',
            explanation: 'Since intervals [1,3] and [2,6] overlap, merge them into [1,6].'
          },
          {
            input: 'intervals = [[1,4],[4,5]]',
            output: '[[1,5]]',
            explanation: 'Intervals [1,4] and [4,5] touch at 4 and are merged into [1,5].'
          }
        ],
        optimal: {
          idea: 'Sort intervals by start time. Keep a current interval curr; if the next interval overlaps (start <= curr[1]), extend curr[1] to the max end. Otherwise, push curr to the result list and start a new curr.',
          code: `class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

        List<int[]> res = new ArrayList<>();

        int curr[] = intervals[0];

        for(int i=1; i<intervals.length; i++){
            if(intervals[i][0] <= curr[1]){
                curr[1] = Math.max(curr[1], intervals[i][1]);
            } else {
                res.add(curr);
                curr = intervals[i];
            }
        }

        res.add(curr);

        return res.toArray(new int[res.size()][]);
    }
}`,
          time: 'O(N log N)',
          timeDesc: 'O(N log N) sorting intervals by start time, followed by an O(N) merge pass.',
          space: 'O(N)',
          spaceDesc: 'O(N) space for the result list.'
        }
      },
      {
        id: 'insert-interval',
        title: 'Insert Interval',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/insert-interval/description/',
        image: null,
        definition: 'Given a sorted array of non-overlapping intervals and a newInterval, insert newInterval into intervals and merge any overlapping intervals.',
        examples: [
          {
            input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]',
            output: '[[1,5],[6,9]]',
            explanation: 'Merging [1,3] with [2,5] produces [1,5].'
          },
          {
            input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]',
            output: '[[1,2],[3,10],[12,16]]',
            explanation: 'newInterval [4,8] overlaps with [3,5], [6,7], and [8,10], merging into [3,10].'
          }
        ],
        optimal: {
          idea: 'Process in three linear phases: (1) add all intervals ending before newInterval starts, (2) merge all overlapping intervals into newInterval using min start and max end, then add it, and (3) append all remaining intervals.',
          code: `class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        int n = intervals.length;

        List<int[]> result = new ArrayList<>();
        int i = 0;

        while(i<n && intervals[i][1] < newInterval[0]){
            result.add(intervals[i]);
            i++;
        }

        while(i<n && intervals[i][0] <= newInterval[1]){
            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
            i++;
        }
        result.add(newInterval);

        while (i < n) {
            result.add(intervals[i]);
            i++;
        }

        return result.toArray(new int[result.size()][]);

    }
}`,
          time: 'O(N)',
          timeDesc: 'O(N) single linear pass across all three phases.',
          space: 'O(N)',
          spaceDesc: 'O(N) space for the result list.'
        }
      },
      {
        id: 'non-overlapping-intervals',
        title: 'Non Overlapping Intervals',
        difficulty: 'Medium',
        leetcodeUrl: 'https://leetcode.com/problems/non-overlapping-intervals/description/',
        image: null,
        definition: 'Given an array of intervals [start, end], return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.',
        examples: [
          {
            input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
            output: '1',
            explanation: 'Removing [1,3] leaves the remaining intervals non-overlapping.'
          },
          {
            input: 'intervals = [[1,2],[1,2],[1,2]]',
            output: '2',
            explanation: 'Remove two [1,2] intervals so only one remains.'
          },
          {
            input: 'intervals = [[1,2],[2,3]]',
            output: '0',
            explanation: 'No intervals overlap, so 0 removals are needed.'
          }
        ],
        optimal: {
          idea: 'Sort intervals by start time and track prevEnd. When the current interval overlaps (start < prevEnd), increment remove and greedily keep the interval with the smaller end time (Math.min) to leave maximum room for future intervals.',
          code: `class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        int remove = 0;
        int prevEnd = intervals[0][1];

        for(int i=1; i<intervals.length; i++){
            if(intervals[i][0] < prevEnd){
                remove++;
                prevEnd = Math.min(prevEnd, intervals[i][1]);
            } else {
                prevEnd = intervals[i][1];
            }
        }

        return remove;
    }
}`,
          time: 'O(N log N)',
          timeDesc: 'O(N log N) sorting intervals by start time, followed by an O(N) linear scan.',
          space: 'O(1)',
          spaceDesc: 'O(1) auxiliary space (excluding sorting stack overhead).'
        }
      },
      {
        id: 'meeting-rooms-ii',
        title: 'Meeting Rooms II',
        difficulty: 'Medium',
        leetcodeUrl: 'https://neetcode.io/problems/meeting-schedule-ii/question?list=neetcode150',
        image: null,
        definition: 'Given an array of meeting time intervals consisting of start and end times, find the minimum number of conference rooms required so all meetings can take place.',
        examples: [
          {
            input: 'intervals = [(0,40),(5,10),(15,20)]',
            output: '2',
            explanation: 'Day 1: (0,40); Day 2: (5,10),(15,20). Two rooms are needed.'
          },
          {
            input: 'intervals = [(4,9)]',
            output: '1',
            explanation: 'Only one meeting, so 1 room is enough.'
          }
        ],
        optimal: {
          idea: 'Sort intervals by start time and maintain a min-heap (PriorityQueue) of end times for currently active meetings. For each meeting, if the earliest-ending room frees up (pq.peek() <= start), reuse it by polling; then push the current meeting\'s end time. The final heap size is the minimum rooms needed.',
          code: `class Solution {
    public int minMeetingRooms(List<Interval> intervals) {
        if(intervals.isEmpty()){
            return 0;
        }

        Collections.sort(intervals, (a, b) -> a.start - b.start);

        PriorityQueue<Integer> pq = new PriorityQueue<>();

        for(Interval interval : intervals){
            if(!pq.isEmpty() && pq.peek() <= interval.start){
                pq.poll();
            }

            pq.offer(interval.end);
        }

        return pq.size();
    }
}`,
          time: 'O(N log N)',
          timeDesc: 'O(N log N) sorting intervals and performing heap insert/poll operations.',
          space: 'O(N)',
          spaceDesc: 'O(N) space for the min-heap in the worst case when all meetings overlap.'
        }
      },
      {
        id: 'minimum-interval-to-include-each-query',
        title: 'Minimum Interval to Include Each Query',
        difficulty: 'Hard',
        leetcodeUrl: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/description/',
        image: null,
        definition: 'Given intervals [left, right] and an array of queries, return for each query the size (right - left + 1) of the smallest interval containing it, or -1 if no such interval exists.',
        examples: [
          {
            input: 'intervals = [[1,4],[2,4],[3,6],[4,4]], queries = [2,3,4,5]',
            output: '[3,3,1,4]',
            explanation: 'Query 2 -> [2,4] (size 3), Query 3 -> [2,4] (size 3), Query 4 -> [4,4] (size 1), Query 5 -> [3,6] (size 4).'
          },
          {
            input: 'intervals = [[2,3],[2,5],[1,8],[20,25]], queries = [2,19,5,22]',
            output: '[2,-1,4,6]',
            explanation: 'No interval contains 19, so its answer is -1.'
          }
        ],
        optimal: {
          idea: 'Sort intervals by start time and queries (paired with original indices) by value. Use a min-heap ordered by [size, rightEnd]: push all intervals starting <= q, pop expired intervals ending < q, and record pq.peek()[0] (or -1 if empty).',
          code: `class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

        int sortedQueries[][] = new int[queries.length][2];
        for(int i=0; i<queries.length; i++){
            sortedQueries[i][0] = queries[i];   // query
            sortedQueries[i][1] = i;            // original index
        }

        Arrays.sort(sortedQueries, (a, b) -> a[0] - b[0]);

        PriorityQueue<int[]> pq = new PriorityQueue<>(
            (a, b) -> a[0] - b[0]
        );

        int ans[] = new int[queries.length];
        int i = 0;

        for(int query[] : sortedQueries){
            int q = query[0];
            int idx = query[1];

            while(i<intervals.length && intervals[i][0] <= q){
                int size = intervals[i][1] - intervals[i][0] +1;
                pq.offer(new int[] {size, intervals[i][1]});
                i++;
            }

            while(!pq.isEmpty() && pq.peek()[1] < q){
                pq.poll();
            }

            if(pq.isEmpty()){
                ans[idx] = -1;
            } else {
                ans[idx] = pq.peek()[0]; 
            }
        }

        return ans;
    }
}`,
          time: 'O((N + Q) log N + Q log Q)',
          timeDesc: 'O(N log N) sorting intervals, O(Q log Q) sorting queries, and each interval is pushed/popped at most once in the min-heap.',
          space: 'O(N + Q)',
          spaceDesc: 'O(N + Q) for the min-heap, sortedQueries array, and answer array.'
        }
      },
    ]
  };
