import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { Modal, Button } from 'antd';

const { confirm } = Modal;

/**
 * 自定义确认弹窗(用于删除, 确认等等)
 * @param title 标题, string|ReactNode
 * @param content 内容, string|ReactNode
 * @param onPopOk 确定后的回调, function 
 * @param onPopCancel 取消后的回调, function 
 * @param okText 确定按钮名称, string, default="确定" 
 * @param okType 确定按钮样式, string, default="danger" 
 * @param cancelText 取消按钮名称, string, default="取消" 
 * @param okButtonProps 确定props, Map, default={disabled: true} 
 */
class PopconfirmCustom extends Component {
    constructor(props) {
        super(props)

    }

    showPropsConfirm = () => {
        const { title, content, onPopOk, onPopCancel, okText, okType, cancelText, okButtonProps } = this.props
        confirm({
            title: title || null,
            content: content || null,
            okText: okText || "确定",
            okType: okType || 'danger',
            okButtonProps: okButtonProps || {
                disabled: true,
            },
            cancelText: cancelText || "取消",
            onOk() {
                onPopOk && onPopOk()
            },
            onCancel() {
                onPopCancel && onPopCancel()
            },
        });
    }

    render() {
        const { children } = this.props

        return (
            <a onClick={this.showPropsConfirm}>{children}</a>
        )
    }
}

PopconfirmCustom.propTypes = {

}

export default PopconfirmCustom