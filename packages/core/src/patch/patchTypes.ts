/**
 * Patch 是 JS → Native / Rust 的最小变更指令集
 * 设计目标：
 * - 顺序执行
 * - 无需上下文推断
 * - 可线性编码（binary / json）
 */

export type Patch =
  | SetTextPatch
  | SetAttrPatch
  | RemoveAttrPatch
  | InsertNodePatch
  | RemoveNodePatch;

export interface BasePatch {
  version: number;  // 全量或增量版本号
  seq: number;      // 全局顺序标记
}
export interface SetTextPatch extends BasePatch {
  op: 'setText';
  id: number;          // NodeID
  text: string;
}

export interface SetAttrPatch extends BasePatch{
  op: 'setAttr';
  id: number;          // NodeID
  name: string;
  value: string;
}

export interface RemoveAttrPatch extends BasePatch{
  op: 'removeAttr';
  id: number;          // NodeID
  name: string;
}

export interface InsertNodePatch extends BasePatch{
  op: 'insert';
  parent: number;     // Parent NodeID
  index: number;      // childNodes index
  node: SerializedNode;
}

export interface RemoveNodePatch extends BasePatch{
  op: 'remove';
  id: number;          // NodeID
}

/**
 * 用于「首次插入」或「跨 Runtime 传输」的节点描述
 * 注意：不包含 children，children 通过后续 insert 表达
 */
export interface SerializedNode {
  id: number;
  namespaceURI?: string | null; // element only
  tag?: string;        // Element only
  text?: string;       // Text node only
  attrs?: Record<string, string>;
}
