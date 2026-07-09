package edu.rbl.dataset.model;

public class BenchmarkResult {
    private final String algorithmName;
    private final long executionTimeNs;
    private final int visitedNodes;
    private final int processedEdges;
    private final double averagePathWeight; // average path cost to all reachable nodes
    private final int reachableNodes;

    public BenchmarkResult(String algorithmName, long executionTimeNs, int visitedNodes, int processedEdges, double averagePathWeight, int reachableNodes) {
        this.algorithmName = algorithmName;
        this.executionTimeNs = executionTimeNs;
        this.visitedNodes = visitedNodes;
        this.processedEdges = processedEdges;
        this.averagePathWeight = averagePathWeight;
        this.reachableNodes = reachableNodes;
    }

    public String getAlgorithmName() {
        return algorithmName;
    }

    public long getExecutionTimeNs() {
        return executionTimeNs;
    }

    public int getVisitedNodes() {
        return visitedNodes;
    }

    public int getProcessedEdges() {
        return processedEdges;
    }

    public double getAveragePathWeight() {
        return averagePathWeight;
    }

    public int getReachableNodes() {
        return reachableNodes;
    }
}
