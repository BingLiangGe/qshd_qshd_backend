import React, { Component } from 'react'
import PropTypes from 'prop-types'
import BraftEditor from 'braft-editor'
import 'braft-editor/dist/index.css'


const excludeControlsEditor = [
    "emoji"
]
const excludeControlsReadOnly = [
    'undo', 'redo', 'separator',
    'font-size', 'line-height', 'letter-spacing', 'separator',
    'text-color', 'bold', 'italic', 'underline', 'strike-through', 'separator',
    'superscript', 'subscript', 'remove-styles', 'emoji',  'separator', 'text-indent', 'text-align', 'separator',
    'headings', 'list-ul', 'list-ol', 'blockquote', 'code', 'separator',
    'link', 'separator', 'hr', 'separator',
    'media', 'separator',
    'clear', 'fullscreen'
]

class componentName extends Component {
    constructor(props) {
        super(props)
        this.state = {
            editorState: null,
        }
    }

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
        const { changeInfo } = this.props
        changeInfo && changeInfo(value.toHTML())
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
                    // style={{marginBottom: "30px"}}
                    excludeControls={changeInfo ? excludeControlsEditor : excludeControlsReadOnly}
                />
            </div>
        )
    }
}

componentName.propTypes = {

}

export default componentName