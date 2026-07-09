package edu.rbl.dataset.model;

import java.util.ArrayDeque;
import java.util.Arrays;
import java.util.Queue;

public class BFS {

    public static BenchmarkResult run(Graph graph, int startVertex) {
        int V = graph.getNumVertices();
        boolean[] visited = new boolean[V];
        int[] distInEdges = new int[V];
        int[] pathWeight = new int[V];
        int[] parent = new int[V];

        Arrays.fill(distInEdges, -1);
        Arrays.fill(pathWeight, -1);
        Arrays.fill(parent, -1);

        int visitedNodesCount = 0;
        int processedEdgesCount = 0;

        long startTime = System.nanoTime();

        Queue<Integer> queue = new ArrayDeque<>();
        queue.add(startVertex);
        visited[startVertex] = true;
        distInEdges[startVertex] = 0;
        pathWeight[startVertex] = 0;
        visitedNodesCount++;

        while (!queue.isEmpty()) {
            int u = queue.poll();

            for (Edge edge : graph.getNeighbors(u)) {
                processedEdgesCount++;
                int v = edge.getDestination();

                if (!visited[v]) {
                    visited[v] = true;
                    distInEdges[v] = distInEdges[u] + 1;
                    pathWeight[v] = pathWeight[u] + edge.getWeight();
                    parent[v] = u;
                    visitedNodesCount++;
                    queue.add(v);
                }
            }
        }

        long endTime = System.nanoTime();
        long duration = endTime - startTime;

        // Calculate average path weight for reachable vertices
        double totalWeight = 0;
        int reachableCount = 0;
        for (int i = 0; i < V; i++) {
            if (pathWeight[i] != -1 && i != startVertex) {
                totalWeight += pathWeight[i];
                reachableCount++;
            }
        }
        double avgWeight = reachableCount > 0 ? totalWeight / reachableCount : 0;

        return new BenchmarkResult("BFS", duration, visitedNodesCount, processedEdgesCount, avgWeight, reachableCount + 1);
    }
}
