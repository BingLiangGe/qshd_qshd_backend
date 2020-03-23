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

class CustomTreeSelectSection extends React.Component {
    constructor(props, context) {
        super(props, context)
        this.state = {
            visible: false,
            inputTitle: null,
            inputValue: null,
            inputKey: [],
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
            const { query } = this.props
            const { eventKey } = treeNode.props
            query(eventKey, (res, callback) => {
                treeNode.props.dataRef.children = res
                callback && callback([...this.props.treeData])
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
                    <TreeNode title={item.name} key={item.id} dataRef={item} isLeaf={!item.flag}>
                        {this.renderTreeNodes(item.children)}
                    </TreeNode>
                )
            }
            return <TreeNode title={item.name} key={item.id} dataRef={item} isLeaf={!item.flag}
                             dataRef={item}/>
        })
    }

    onSelect = (selectedKeys, info) => {
        const { changeTreeSelectValue } = this.props
        if (info) {
            const key = info.node.props.eventKey
            this.setState({
                inputTitle: info.node.props.title,
                inputValue: key,
                inputKey: selectedKeys || [],
                visible: false
            })
            changeTreeSelectValue && changeTreeSelectValue(key)
        } else {
            this.setState({
                inputTitle: selectedKeys,
                inputValue: selectedKeys,
                inputKey: selectedKeys || [],
                visible: false
            })
            changeTreeSelectValue && changeTreeSelectValue(selectedKeys)
        }
    }

    content = () => {
        const { treeData, boxStyles, ...params } = this.props
        const { inputKey } = this.state
        return <div style={boxStyles || styles.treeContainer}>
            <Tree
                loadData={this.onLoadData}
                onSelect={this.onSelect}
                selectedKeys={inputKey}
                {...params}
            >
                {this.renderTreeNodes(treeData)}
            </Tree>
        </div>
    }

    ChangeVisible = (visible) => {
        this.setState({
            visible
        })
    }

    render() {
        const { visible, inputTitle } = this.state
        return (
            <div>
                <Popover
                    content={this.content()}
                    title={null}
                    trigger="click"
                    placement="bottomLeft"
                    visible={visible}
                    onVisibleChange={this.ChangeVisible}
                >
                    <Input style={{ marginBottom: 8 }} placeholder="选择部门" onChange={this.onChange}
                            value={inputTitle}/>
                </Popover>
            </div>
        )
    }
}

export default CustomTreeSelectSection
