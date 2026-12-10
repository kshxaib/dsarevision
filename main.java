import java.util.PriorityQueue;

class Solution {
    public int[][] kClosest(int[][] points, int k) {
        PriorityQueue<int []> pq = new PriorityQueue<>(
            (a, b) -> (b[0] * b[0] + b[1] * b[1]) - (a[0] * a[0] + a[1] * a[1])
        ); 

        for(int i=0; i<k; i++){
            pq.add(points[i]);
        }

        for(int i=k; i<points.length; i++){
            int currDist = points[i][0] * points[i][0] + points[i][1] * points[i][1];
            int top[] = pq.peek();
            int topDist = top[0] * top[0] + top[1] * top[1];

            if(currDist < topDist){
                pq.poll();
                pq.add(points[i]);
            }
        }

        int result[][] = new int[k][2];
        for(int i=0; i<k; i++){
            result[i] = pq.poll();
        }

        return result;
    }
}