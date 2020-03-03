// import React from "react"
// import { TreeSelect } from 'antd'
//
// const TreeNode = TreeSelect.TreeNode
//
// class CustomTreeSelect extends React.Component {
//     state = {
//         value: undefined,
//         treeData: [
//             {
//                 title: 'Node1',
//                 value: '值0-0',
//                 key: 'key0-0',
//                 isLeaf: false,
//                 children: [{
//                     title: 'Child Node1',
//                     value: '0-0-1',
//                     key: '0-0-1'
//                 }, {
//                     title: 'Child Node2',
//                     value: '0-0-2',
//                     key: '0-0-2'
//                 }]
//             }, {
//                 title: 'Node2',
//                 value: '0-1',
//                 key: '0-1',
//                 isLeaf: true
//             }
//         ]
//     }
//
//     onLoadData = treeNode =>
//         new Promise(resolve => {
//             const { query } = this.props
//             const { value } = treeNode.props
//             query(value)
//             resolve()
//             // setTimeout(() => {
//             //
//             //     this.setState({
//             //         treeData: this.dataErgodic(treeData, eventKey)
//             //     }, () => {
//             //         console.log(this.state.treeData)
//             //     })
//             //     resolve()
//             // }, 300)
//         })
//
//     onChange = value => {
//         console.log(value)
//         this.setState({ value })
//     }
//
//     renderTreeNode = (data) => {
//         return data.map((pitem, pindex) => {
//             if (pitem.children && pitem.children instanceof Array && pitem.children.length) {
//                 return <TreeNode value={pitem.id} title={pitem.name} key={pitem.id}>
//                     {this.renderTreeNode(pitem.children)}
//                 </TreeNode>
//             } else if (!!pitem.flag && (!pitem.children || !pitem.children.length)) {
//                 return <TreeNode value={pitem.id} title={pitem.name} key={pitem.id}>
//                     <TreeNode value="" title="" key={Math.random() * 100}></TreeNode>
//                 </TreeNode>
//             } else {
//                 return <TreeNode value={pitem.id} title={pitem.name} key={pitem.id}/>
//             }
//         })
//     }
//
//     render() {
//         const { treeData } = this.props
//         return (
//             <TreeSelect
//                 showSearch
//                 style={{ width: 300 }}
//                 value={this.state.value}
//                 dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
//                 placeholder="Please select"
//                 allowClear
//                 onChange={this.onChange}
//                 loadData={this.onLoadData}
//             >
//                 {this.renderTreeNode(treeData)}
//             </TreeSelect>
//         )
//     }
// }
//
// export default CustomTreeSelect

import React from "react"
import { Tree, Input } from 'antd'

const TreeNode = Tree.TreeNode
const Search = Input.Search

class CustomTreeSelect extends React.Component {
    state = {
        treeData: [
            { title: 'Expand to load', key: '0' },
            { title: 'Expand to load', key: '1' },
            { title: 'Tree Node', key: '2', isLeaf: true }
        ]
    }
    onLoadData = (treeNode) => {
        return new Promise((resolve) => {
            if (treeNode.props.children) {
                resolve()
                return
            }
            setTimeout(() => {
                treeNode.props.dataRef.children = [
                    { title: 'Child Node', key: `${treeNode.props.eventKey}-0` },
                    { title: 'Child Node', key: `${treeNode.props.eventKey}-1` }
                ]
                this.setState({
                    treeData: [...this.state.treeData]
                })
                resolve()
            }, 1000)
        })
    }
    renderTreeNodes = (data) => {
        return data.map((item) => {
            if (item.children) {
                return (
                    <TreeNode title={item.title} key={item.key} dataRef={item}>
                        {this.renderTreeNodes(item.children)}
                    </TreeNode>
                )
            }
            return <TreeNode {...item} dataRef={item}/>
        })
    }

    onSelect = (selectedKeys, info) => {
        console.log('selected', selectedKeys, info)
    }

    render() {
        return (
            <div>
                <Search style={{ marginBottom: 8 }} placeholder="Search" onChange={this.onChange}/>
                <Tree
                    loadData={this.onLoadData}
                    onSelect={this.onSelect}
                >
                    {this.renderTreeNodes(this.state.treeData)}
                </Tree>
            </div>
        )
    }
}

export default CustomTreeSelect
