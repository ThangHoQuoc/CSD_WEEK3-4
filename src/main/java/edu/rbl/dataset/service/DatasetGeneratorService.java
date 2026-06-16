package edu.rbl.dataset.service;

import edu.rbl.dataset.export.DatasetExporter;
import edu.rbl.dataset.generator.GraphGenerator;
import edu.rbl.dataset.model.Edge;

import java.nio.file.Path;
import java.util.List;

public class DatasetGeneratorService {
    private static final Path DATASETS_DIRECTORY = Path.of("datasets");

    private static final int SMALL_VERTICES = 20;
    private static final int MEDIUM_VERTICES = 100;
    private static final int LARGE_VERTICES = 1_000;

    private final GraphGenerator graphGenerator;
    private final DatasetExporter datasetExporter;

    public DatasetGeneratorService() {
        this(new GraphGenerator(), new DatasetExporter());
    }

    public DatasetGeneratorService(GraphGenerator graphGenerator, DatasetExporter datasetExporter) {
        this.graphGenerator = graphGenerator;
        this.datasetExporter = datasetExporter;
    }

    public void generateAllDatasets() {
        generateDataset("small_sparse.txt", SMALL_VERTICES, sparseEdges(SMALL_VERTICES), true);
        generateDataset("small_dense.txt", SMALL_VERTICES, denseEdges(SMALL_VERTICES), true);

        generateDataset("medium_sparse.txt", MEDIUM_VERTICES, sparseEdges(MEDIUM_VERTICES), true);
        generateDataset("medium_dense.txt", MEDIUM_VERTICES, denseEdges(MEDIUM_VERTICES), true);

        generateDataset("large_sparse.txt", LARGE_VERTICES, sparseEdges(LARGE_VERTICES), true);
        generateDataset("large_dense.txt", LARGE_VERTICES, denseEdges(LARGE_VERTICES), true);

        generateDataset("weighted_graph.txt", MEDIUM_VERTICES, sparseEdges(MEDIUM_VERTICES), true);
        generateDataset("unweighted_graph.txt", MEDIUM_VERTICES, sparseEdges(MEDIUM_VERTICES), false);
    }

    private void generateDataset(String fileName, int vertices, int edges, boolean weighted) {
        List<Edge> generatedEdges = graphGenerator.generate(vertices, edges, weighted);
        Path outputPath = DATASETS_DIRECTORY.resolve(fileName);

        datasetExporter.exportToTxt(vertices, generatedEdges, outputPath);
    }

    private int sparseEdges(int vertices) {
        // Sparse graph: edge count grows linearly with the number of vertices.
        return vertices * 2;
    }

    private int denseEdges(int vertices) {
        // Dense graph: use a large fraction of all possible directed edges.
        return vertices * (vertices - 1) / 4;
    }
}
