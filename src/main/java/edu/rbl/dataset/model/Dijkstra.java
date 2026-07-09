package edu.rbl.dataset.model;

import java.util.Arrays;
import java.util.PriorityQueue;

public class Dijkstra {

    public static class Node implements Comparable<Node> {
        public final int vertex;
        public final int distance;

        public Node(int vertex, int distance) {
            this.vertex = vertex;
            this.distance = distance;
        }

        @Override
        public int compareTo(Node other) {
            return Integer.compare(this.distance, other.distance);
        }
    }

    public static BenchmarkResult run(Graph graph, int startVertex) {
        int V = graph.getNumVertices();
        int[] dist = new int[V];
        boolean[] settled = new boolean[V];
        int[] parent = new int[V];

        Arrays.fill(dist, Integer.MAX_VALUE);
        Arrays.fill(parent, -1);

        int visitedNodesCount = 0;
        int processedEdgesCount = 0;

        long startTime = System.nanoTime();

        PriorityQueue<Node> pq = new PriorityQueue<>(V);
        dist[startVertex] = 0;
        pq.add(new Node(startVertex, 0));

        while (!pq.isEmpty()) {
            Node node = pq.poll();
            int u = node.vertex;

            if (settled[u]) {
                continue;
            }

            settled[u] = true;
            visitedNodesCount++;

            for (Edge edge : graph.getNeighbors(u)) {
                processedEdgesCount++;
                int v = edge.getDestination();

                if (!settled[v]) {
                    int newDist = dist[u] + edge.getWeight();
                    if (newDist < dist[v]) {
                        dist[v] = newDist;
                        parent[v] = u;
                        pq.add(new Node(v, dist[v]));
                    }
                }
            }
        }

        long endTime = System.nanoTime();
        long duration = endTime - startTime;

        // Calculate average path weight for reachable vertices
        double totalWeight = 0;
        int reachableCount = 0;
        for (int i = 0; i < V; i++) {
            if (dist[i] != Integer.MAX_VALUE && i != startVertex) {
                totalWeight += dist[i];
                reachableCount++;
            }
        }
        double avgWeight = reachableCount > 0 ? totalWeight / reachableCount : 0;

        return new BenchmarkResult("Dijkstra", duration, visitedNodesCount, processedEdgesCount, avgWeight, reachableCount + 1);
    }
}
