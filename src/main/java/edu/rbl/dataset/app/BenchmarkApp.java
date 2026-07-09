package edu.rbl.dataset.app;

import edu.rbl.dataset.model.Graph;
import edu.rbl.dataset.model.GraphLoader;
import edu.rbl.dataset.model.BFS;
import edu.rbl.dataset.model.Dijkstra;
import edu.rbl.dataset.model.BenchmarkResult;

import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

public class BenchmarkApp {

    private static final int WARMUP_RUNS = 100;
    private static final int BENCHMARK_RUNS = 200;

    public static void main(String[] args) {
        String[] files = {
            "small_sparse.txt", "small_dense.txt",
            "medium_sparse.txt", "medium_dense.txt",
            "large_sparse.txt", "large_dense.txt",
            "unweighted_graph.txt", "weighted_graph.txt"
        };

        Path datasetsDir = Path.of("datasets");
        List<String> reportLines = new ArrayList<>();
        StringBuilder jsonBuilder = new StringBuilder();

        reportLines.add("# CSD201 RBL: BFS vs Dijkstra Benchmark Report");
        reportLines.add("");
        reportLines.add(String.format("| %-25s | %-10s | %-12s | %-12s | %-12s | %-15s | %-12s |", 
            "Dataset", "Vertices", "Algorithm", "Avg Time(ms)", "Visited Nodes", "Proc Edges", "Avg Path Cost"));
        reportLines.add(String.format("|-%-25s-|-%-10s-|-%-12s-|-%-12s-|-%-12s-|-%-15s-|-%-12s-|", 
            "-------------------------", "----------", "------------", "------------", "------------", "---------------", "------------"));

        jsonBuilder.append("[\n");

        System.out.println("==========================================================================================");
        System.out.println("                         BFS vs Dijkstra Benchmark Engine                                ");
        System.out.println("==========================================================================================");
        System.out.printf("%-22s %-8s %-10s %-12s %-12s %-12s %-10s%n", 
            "Dataset", "V", "Algo", "Time (ms)", "Visited V", "Relaxed E", "Avg Cost");
        System.out.println("------------------------------------------------------------------------------------------");

        boolean firstJsonElement = true;

        for (int i = 0; i < files.length; i++) {
            String fileName = files[i];
            Path filePath = datasetsDir.resolve(fileName);
            if (!Files.exists(filePath)) {
                System.out.println("Skipping: " + fileName + " (File not found)");
                continue;
            }

            try {
                Graph graph = GraphLoader.loadFromFile(filePath);
                if (graph == null) continue;

                int V = graph.getNumVertices();
                int startNode = 0; // standard start vertex

                // Warm up JVM
                for (int w = 0; w < WARMUP_RUNS; w++) {
                    BFS.run(graph, startNode);
                    Dijkstra.run(graph, startNode);
                }

                // Benchmark BFS
                long bfsTotalTime = 0;
                BenchmarkResult bfsLast = null;
                for (int r = 0; r < BENCHMARK_RUNS; r++) {
                    bfsLast = BFS.run(graph, startNode);
                    bfsTotalTime += bfsLast.getExecutionTimeNs();
                }
                double bfsAvgMs = (bfsTotalTime / (double) BENCHMARK_RUNS) / 1_000_000.0;

                // Benchmark Dijkstra
                long dijkstraTotalTime = 0;
                BenchmarkResult dijkstraLast = null;
                for (int r = 0; r < BENCHMARK_RUNS; r++) {
                    dijkstraLast = Dijkstra.run(graph, startNode);
                    dijkstraTotalTime += dijkstraLast.getExecutionTimeNs();
                }
                double dijkstraAvgMs = (dijkstraTotalTime / (double) BENCHMARK_RUNS) / 1_000_000.0;

                // Display console results
                System.out.printf("%-22s %-8d %-10s %-12.4f %-12d %-12d %-10.2f%n", 
                    fileName, V, "BFS", bfsAvgMs, bfsLast.getVisitedNodes(), bfsLast.getProcessedEdges(), bfsLast.getAveragePathWeight());
                System.out.printf("%-22s %-8d %-10s %-12.4f %-12d %-12d %-10.2f%n", 
                    fileName, V, "Dijkstra", dijkstraAvgMs, dijkstraLast.getVisitedNodes(), dijkstraLast.getProcessedEdges(), dijkstraLast.getAveragePathWeight());
                System.out.println("------------------------------------------------------------------------------------------");

                // Save report lines
                reportLines.add(String.format("| %-25s | %-10d | %-12s | %-12.4f | %-12d | %-15d | %-12.2f |", 
                    fileName, V, "BFS", bfsAvgMs, bfsLast.getVisitedNodes(), bfsLast.getProcessedEdges(), bfsLast.getAveragePathWeight()));
                reportLines.add(String.format("| %-25s | %-10d | %-12s | %-12.4f | %-12d | %-15d | %-12.2f |", 
                    fileName, V, "Dijkstra", dijkstraAvgMs, dijkstraLast.getVisitedNodes(), dijkstraLast.getProcessedEdges(), dijkstraLast.getAveragePathWeight()));

                // Save JSON output
                if (!firstJsonElement) {
                    jsonBuilder.append(",\n");
                }
                firstJsonElement = false;
                jsonBuilder.append(String.format(
                    "  {\n" +
                    "    \"dataset\": \"%s\",\n" +
                    "    \"vertices\": %d,\n" +
                    "    \"bfs\": {\n" +
                    "      \"timeMs\": %.4f,\n" +
                    "      \"visitedNodes\": %d,\n" +
                    "      \"processedEdges\": %d,\n" +
                    "      \"avgPathCost\": %.2f\n" +
                    "    },\n" +
                    "    \"dijkstra\": {\n" +
                    "      \"timeMs\": %.4f,\n" +
                    "      \"visitedNodes\": %d,\n" +
                    "      \"processedEdges\": %d,\n" +
                    "      \"avgPathCost\": %.2f\n" +
                    "    }\n" +
                    "  }", 
                    fileName, V, 
                    bfsAvgMs, bfsLast.getVisitedNodes(), bfsLast.getProcessedEdges(), bfsLast.getAveragePathWeight(),
                    dijkstraAvgMs, dijkstraLast.getVisitedNodes(), dijkstraLast.getProcessedEdges(), dijkstraLast.getAveragePathWeight()
                ));

            } catch (IOException e) {
                System.err.println("Error processing file " + fileName + ": " + e.getMessage());
            }
        }
        jsonBuilder.append("\n]");

        // Ensure visualizer directory exists
        try {
            Path visDir = Path.of("visualizer");
            Files.createDirectories(visDir);
            
            // Save JSON results to visualizer folder
            Path resultsJsonPath = visDir.resolve("results.json");
            try (FileWriter writer = new FileWriter(resultsJsonPath.toFile())) {
                writer.write(jsonBuilder.toString());
            }
            
            // Save markdown report
            Path reportMarkdownPath = visDir.resolve("report.md");
            try (FileWriter writer = new FileWriter(reportMarkdownPath.toFile())) {
                for (String line : reportLines) {
                    writer.write(line + "\n");
                }
            }
            
            System.out.println("\nBenchmark Completed successfully.");
            System.out.println("JSON report exported to: " + resultsJsonPath.toAbsolutePath());
            System.out.println("Markdown report exported to: " + reportMarkdownPath.toAbsolutePath());
        } catch (IOException e) {
            System.err.println("Error writing reports: " + e.getMessage());
        }
    }
}
