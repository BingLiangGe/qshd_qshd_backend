import React from "react"
import { Table, Input, Icon, message, Popconfirm } from 'antd'
import "./index.less"
import { setSelectionRange } from "../../../utils/util"

const { TextArea } = Input

class EditableCell extends React.Component {
    state = {
        value: this.props.value,
        editable: false
    }
    handleChange = (e) => {
        const value = e.target.value.replace(/\r|\n/g, "")
        this.setState({ value })
    }
    check = () => {
        const { value } = this.state
        const { onChange } = this.props
        const val = value.replace(/\r|\n/g, "")
        if (!val) {
            message.warning("请输入备注信息")
            return
        }
        this.setState({ editable: false })
        if (onChange) {
            onChange(val)
        }
    }
    edit = () => {
        this.setState({ editable: true })
    }

    render() {
        const { value, editable } = this.state
        return (
            <div className="editable-cell">
                {
                    editable ?
                        <div className="editable-cell-input-wrapper">
                            <TextArea
                                ref={r => r && r.focus()}
                                placeholder="请输入内容"
                                value={value}
                                onChange={this.handleChange}
                                onPressEnter={this.check}
                                autosize/>
                            <Icon
                                type="check"
                                className="editable-cell-icon-check"
                                onClick={this.check}
                            />
                        </div>
                        :
                        <div className="editable-cell-text-wrapper">
                            {value || ' '}
                            <Icon
                                type="edit"
                                className="editable-cell-icon"
                                onClick={this.edit}
                            />
                        </div>
                }
            </div>
        )
    }
}

export default EditableCell