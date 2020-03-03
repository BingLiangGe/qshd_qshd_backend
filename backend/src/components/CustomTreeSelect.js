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
import { Tree, Popover, Input } from 'antd'

const TreeNode = Tree.TreeNode
const Search = Input.Search

const styles = {
    treeContainer: {
        minWidth: "400px",
        minHeight: "400px"
    },
    fullWH: {
        width: "100%",
        height: "100%"
    }
}

class CustomTreeSelect extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            visible: false,
            inputTitle: null,
            inputValue: null,
            treeData: [
                { name: 'Expand to load', id: '0', flag: true },
                { name: 'Expand to load', id: '1', flag: true },
                { name: 'Tree Node', id: '2' }
            ]
        }
    }

    onLoadData = (treeNode) => {
        return new Promise((resolve) => {
            if (treeNode.props.children) {
                resolve()
                return
            }
            const { query, dispatch } = this.props
            const { eventKey } = treeNode.props
            query(eventKey, (res) => {
                console.log(res)
                treeNode.props.dataRef.children = res
                console.log([ ...this.props.treeData ])
                dispatch({
                    type: "sysUser/set",
                    payload: {
                        lowerleveldepartment: [ ...this.props.treeData ]
                    }
                })
                resolve()
            })
            // setTimeout(() => {
            //     treeNode.props.dataRef.children = [
            //         { name: 'Child Node', id: `${ treeNode.props.eventKey }-0` },
            //         { name: 'Child Node', id: `${ treeNode.props.eventKey }-1` }
            //     ]
            //     console.log([ ...this.state.treeData ])
            //     this.setState({
            //         treeData: [ ...this.state.treeData ]
            //     })
            //     resolve()
            // }, 1000)
        })
    }
    renderTreeNodes = (data) => {
        return data.map((item) => {
            if (item.children) {
                return (
                    <TreeNode title={ item.name } key={ item.id } dataRef={ item } isLeaf={ !item.flag }>
                        { this.renderTreeNodes(item.children) }
                    </TreeNode>
                )
            }
            return <TreeNode title={ item.name } key={ item.id } dataRef={ item } isLeaf={ !item.flag }
                             dataRef={ item }/>
        })
    }

    onSelect = (selectedKeys, info) => {
        const { changeTreeSelectValue } = this.props
        const key = info.node.props.eventKey
        this.setState({
            inputTitle: info.node.props.title,
            inputValue: key,
            visible: false
        })
        changeTreeSelectValue && changeTreeSelectValue(key)
    }

    content = () => {
        const { treeData, boxStyles, ...params } = this.props
        console.log(treeData)
        return <div style={ boxStyles || styles.treeContainer }>
            <Tree
                loadData={ this.onLoadData }
                onSelect={ this.onSelect }
                { ...params }
            >
                { this.renderTreeNodes(treeData) }
            </Tree>
        </div>
    }

    ChangeVisible = (visible) => {
        this.setState({
            visible
        });
    }

    render() {
        const { visible, inputTitle } = this.state

        return (
            <div>
                <Popover
                    content={ this.content() }
                    title={ null }
                    trigger="click"
                    placement="bottomLeft"
                    visible={ visible }
                    onVisibleChange={ this.ChangeVisible }
                >
                    <Search style={ { marginBottom: 8 } } placeholder="选择部门" onChange={ this.onChange }
                            value={ inputTitle }/>
                </Popover>
            </div>
        )
    }
}

export default CustomTreeSelect
