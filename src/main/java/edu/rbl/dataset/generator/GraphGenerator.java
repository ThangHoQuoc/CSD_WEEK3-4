package edu.rbl.dataset.generator;

import edu.rbl.dataset.model.Edge;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

public class GraphGenerator {
    private static final int UNWEIGHTED_EDGE_WEIGHT = 1;
    private static final int MIN_WEIGHT = 1;
    private static final int MAX_WEIGHT = 100;

    private final Random random;

    public GraphGenerator() {
        this.random = new Random();
    }

    public GraphGenerator(Random random) {
        this.random = random;
    }

    public List<Edge> generate(int vertices, int edges, boolean weighted) {
        validateInput(vertices, edges);

        List<Edge> graphEdges = new ArrayList<>();
        Set<String> existingEdges = new HashSet<>();

        while (graphEdges.size() < edges) {
            int source = random.nextInt(vertices);
            int destination = random.nextInt(vertices);

            // Self-loops are not allowed because an edge must connect two different vertices.
            if (source == destination) {
                continue;
            }

            String edgeKey = source + "-" + destination;

            // Avoid duplicate directed edges so the generated dataset has the requested edge count.
            if (existingEdges.contains(edgeKey)) {
                continue;
            }

            int weight = weighted ? generateWeight() : UNWEIGHTED_EDGE_WEIGHT;

            graphEdges.add(new Edge(source, destination, weight));
            existingEdges.add(edgeKey);
        }

        return graphEdges;
    }

    private void validateInput(int vertices, int edges) {
        if (vertices < 2) {
            throw new IllegalArgumentException("Number of vertices must be at least 2.");
        }

        int maxDirectedEdges = vertices * (vertices - 1);
        if (edges < 0 || edges > maxDirectedEdges) {
            throw new IllegalArgumentException("Number of edges must be between 0 and " + maxDirectedEdges + ".");
        }
    }

    private int generateWeight() {
        return random.nextInt(MAX_WEIGHT - MIN_WEIGHT + 1) + MIN_WEIGHT;
    }
}
