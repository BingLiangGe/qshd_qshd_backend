/**
 * @Description:
 * @author pdl
 * @date 2020/5/8
*/

import React, { Component } from 'react'
import PropTypes from 'prop-types'
import BraftEditor from 'braft-editor'
import 'braft-editor/dist/index.css'
import _ from 'lodash'


const excludeControlsEditor = [
    "emoji"
]
const excludeControlsReadOnly = [
    'undo', 'redo', 'separator',
    'font-size', 'line-height', 'letter-spacing', 'separator',
    'text-color', 'bold', 'italic', 'underline', 'strike-through', 'separator',
    'superscript', 'subscript', 'remove-styles', 'emoji', 'separator', 'text-indent', 'text-align', 'separator',
    'headings', 'list-ul', 'list-ol', 'blockquote', 'code', 'separator',
    'link', 'separator', 'hr', 'separator',
    'media', 'separator',
    'clear', 'fullscreen'
]

class componentName extends Component {
    constructor(props) {
        super(props)
        this.state = {
            editorState: null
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
            changeInfo && changeInfo(!value.isEmpty() ? value.toHTML() : undefined)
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
        const { changeInfo, placeholder, contentStyle } = this.props
        return (
            <div>
                <BraftEditor
                    {...this.props}
                    placeholder={placeholder || "请输入协议内容"}
                    value={editorState}
                    readOnly={!changeInfo}
                    onChange={this.handleEditorChange}
                    onSave={this.submitContent}
                    // style={{marginBottom: "30px"}}
                    excludeControls={changeInfo ? excludeControlsEditor : excludeControlsReadOnly}
                />
            </div>
        )
    }
}

componentName.propTypes = {}

export default componentName
