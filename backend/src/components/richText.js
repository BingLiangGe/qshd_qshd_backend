import React, { Component } from 'react'
import PropTypes from 'prop-types'
import BraftEditor from 'braft-editor'
import 'braft-editor/dist/index.css'
import _ from 'lodash';


const excludeControls = [
    "emoji"
]

class componentName extends Component {
    constructor(props) {
        super(props)
        this.state = {
            editorState: null,
        }
    }

    // componentWillReceiveProps(nextProps) {
    //     if (!this.state.editorState || !_.isEqual(nextProps.protocolInfo, this.state.editorState.toHTML())) {
    //         const editorState = BraftEditor.createEditorState(nextProps.protocolInfo)
    // 		this.setState({
    //             editorState
    //         })
    // 	}

    // }

    componentWillMount() {
        const { protocolInfo } = this.props
        if (protocolInfo) {
            const editorState = BraftEditor.createEditorState(protocolInfo)
            this.setState({
                editorState
            })
        }
    }

    handleEditorChange = (value) => {
        if (!_.isEqual(this.props.protocolInfo, value.toHTML())) {
            const { changeInfo } = this.props
            this.setState({
                editorState: value
            })
            changeInfo && changeInfo(value.toHTML())
        }

    }

    submitContent = async () => {
        // 在编辑器获得焦点时按下ctrl+s会执行此方法
        // 编辑器内容提交到服务端之前，可直接调用editorState.toHTML()来获取HTML格式的内容
        // const htmlContent = this.state.editorState.toHTML()
        // const result = await saveEditorContent(htmlContent)
    }

    render() {
        const { editorState } = this.state
        const { changeInfo } = this.props
        return (
            <div>
                <BraftEditor
                    placeholder="请输入协议内容"
                    value={editorState}
                    readOnly={!changeInfo}
                    onChange={this.handleEditorChange}
                    onSave={this.submitContent}
                    contentStyle={{ height: 'auto', minHeight: 50 }}
                    excludeControls={excludeControls}
                />
            </div>
        )
    }
}

componentName.propTypes = {

}

export default componentName