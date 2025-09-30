class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const newNode = new TreeNode(value);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this.insertNode(this.root, newNode);
  }

  insertNode(node, newNode) {
    if (newNode.value < node.value) {
      if (!node.left) {
        node.left = newNode;
      } else {
        this.insertNode(node.left, newNode);
      }
    } else {
      if (!node.right) {
        node.right = newNode;
      } else {
        this.insertNode(node.right, newNode);
      }
    }
  }

  inorder(node) {
    return node
      ? [...this.inorder(node.left), node.value, ...this.inorder(node.right)]
      : [];
  }

  preorder(node) {
    return node
      ? [node.value, ...this.preorder(node.left), ...this.preorder(node.right)]
      : [];
  }

  postorder(node) {
    return node
      ? [
          ...this.postorder(node.left),
          ...this.postorder(node.right),
          node.value,
        ]
      : [];
  }
}

const binaryTree = new BinaryTree();

function addToBinaryTree() {
  const input = document.getElementById("binaryInput").value;
  if (input) {
    binaryTree.insert(Number(input));
    document.getElementById("binaryInput").value = "";
    alert("Número adicionado à árvore!");
  }
}

function traverseBinaryTree() {
  const inorder = binaryTree.inorder(binaryTree.root);
  const preorder = binaryTree.preorder(binaryTree.root);
  const postorder = binaryTree.postorder(binaryTree.root);

  document.getElementById("binaryTreeOutput").innerHTML =
    `<strong>Em ordem:</strong> ${inorder.join(", ")}<br>` +
    `<strong>Pré-ordem:</strong> ${preorder.join(", ")}<br>` +
    `<strong>Pós-ordem:</strong> ${postorder.join(", ")}`;
}

class Graph {
  constructor() {
    this.adjacencyList = {};
  }

  addVertex(vertex) {
    if (!this.adjacencyList[vertex]) {
      this.adjacencyList[vertex] = [];
    }
  }

  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);
    this.adjacencyList[v1].push(v2);
    this.adjacencyList[v2].push(v1);
  }

  bfs(start) {
    const queue = [start];
    const visited = {};
    const result = [];

    visited[start] = true;

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (const neighbor of this.adjacencyList[vertex]) {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

  dfs(start, visited = {}, result = []) {
    visited[start] = true;
    result.push(start);

    for (const neighbor of this.adjacencyList[start]) {
      if (!visited[neighbor]) {
        this.dfs(neighbor, visited, result);
      }
    }

    return result;
  }
}

const graph = new Graph();

function addEdge() {
  const nodeInput = document.getElementById("graphNodeInput").value;
  const edgeInput = document.getElementById("graphEdgeInput").value;

  if (nodeInput && edgeInput) {
    graph.addEdge(Number(nodeInput), Number(edgeInput));
    document.getElementById("graphNodeInput").value = "";
    document.getElementById("graphEdgeInput").value = "";
    alert("Aresta adicionada ao grafo!");
  }
}

function openBfsModal() {
  document.getElementById("modal").style.display = "block";
  document.getElementById("vertexInput").setAttribute("data-mode", "bfs");
}

function openDfsModal() {
  document.getElementById("modal").style.display = "block";
  document.getElementById("vertexInput").setAttribute("data-mode", "dfs");
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

function executeSearch() {
  const startVertex = document.getElementById("vertexInput").value;

  if (!startVertex) {
    alert("Por favor, insira um vértice.");
    return;
  }

  const mode = document.getElementById("vertexInput").getAttribute("data-mode");

  let result;

  if (mode === "bfs") {
    result = graph.bfs(Number(startVertex));
    if (result.length === 0) {
      alert("Vértice não encontrado ou sem conexões.");
    }
    document.getElementById(
      "graphOutput"
    ).innerHTML = `<strong>Busca em Largura:</strong> ${result.join(", ")}`;
  } else if (mode === "dfs") {
    result = graph.dfs(Number(startVertex)); 
    if (result.length === 0) {
      alert("Vértice não encontrado ou sem conexões.");
    }
    document.getElementById(
      "graphOutput"
    ).innerHTML = `<strong>Busca em Profundidade:</strong> ${result.join(", ")}`;
  }

  closeModal(); 
}
