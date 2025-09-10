import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface TreeNode {
  name: string;
  children: TreeNode[];
  expanded?: boolean; // فلاغ show/hide
}

@Component({
  selector: 'app-tree',
  standalone: true,
  imports: [CommonModule , FormsModule],
  templateUrl: './tree.component.html',
  styleUrl: './tree.component.scss'
})
export class TreeComponent {
  trees: TreeNode[] = [];

  // Popup Controls
  showTreePopup = false;
  showNodePopup = false;
  showEditPopup = false;

  newTreeName = '';
  newNodeName = '';
  editNodeName = '';

  activeTreeIndex: number | null = null;
  activeParent: TreeNode | null = null;
  activeNode: TreeNode | null = null;

  // === Create Tree ===
  openTreePopup() {
    this.showTreePopup = true;
  }

  closeTreePopup() {
    this.showTreePopup = false;
    this.newTreeName = '';
  }

  saveTree() {
    const name = this.newTreeName.trim();
    if (!name) return;
    this.trees.push({ name, children: [], expanded: true });
    this.closeTreePopup();
    this.logFinalObject();
  }

  // === Add Node (Branch/Sub/Sub-Sub) ===
  openNodePopup(parent: TreeNode) {
    this.activeParent = parent;
    this.showNodePopup = true;
  }

  closeNodePopup() {
    this.showNodePopup = false;
    this.newNodeName = '';
    this.activeParent = null;
  }

  saveNode() {
    const name = this.newNodeName.trim();
    if (!name || !this.activeParent) return;

    this.activeParent.children.push({ name, children: [], expanded: true });
    this.closeNodePopup();
    this.logFinalObject();
  }

  // === Edit Node ===
  openEditPopup(node: TreeNode) {
    this.activeNode = node;
    this.editNodeName = node.name;
    this.showEditPopup = true;
  }

  closeEditPopup() {
    this.showEditPopup = false;
    this.editNodeName = '';
    this.activeNode = null;
  }

  saveEdit() {
    const name = this.editNodeName.trim();
    if (!name || !this.activeNode) return;

    this.activeNode.name = name;
    this.closeEditPopup();
    this.logFinalObject();
  }

  // === Delete Node ===
  deleteTree(index: number) {
    this.trees.splice(index, 1);
    this.logFinalObject();
  }

  deleteNode(parent: TreeNode, childIndex: number) {
    parent.children.splice(childIndex, 1);
    this.logFinalObject();
  }

  // === Toggle Show/Hide ===
  toggleExpand(node: TreeNode) {
    node.expanded = !node.expanded;
  }

  // === Final Object Log ===
  logFinalObject() {
    console.log('Final Tree Object:', JSON.stringify(this.trees, null, 2));
  }
}
 
 



