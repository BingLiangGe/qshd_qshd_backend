/**
 * 同意/拒绝的方法
 */
import _ from 'lodash';
import { message, Modal, Button, Input } from "antd"
import { styles } from "../couponList/table"
import pathToRegexp from 'path-to-regexp';

export function updateBase(target) {

    // 通用方法    
    target.prototype.update = function (couponId, titleStatus) {
        const { textAreaValue } = this.state
        if (titleStatus === 2 && !textAreaValue.length) {
            message.warning("请填写拒绝原因-_-")
            return
        }
        console.log(this.props.location);
        new Promise((resolve, reject) => {
            this.props.dispatch({
                type: "approvalList/update",
                payload: {
                    couponId: couponId,
                    action: titleStatus,
                    remarks: textAreaValue || ""
                },
                resolve,
                callQuery: pathToRegexp('/approvalList/:id').exec(this.props.location.pathname) ? this.props.params.id : null
            })
        }).then(res => {
            if (res) {
                if (titleStatus === 2) {
                    this.approvalCancel()
                }
                message.success(`${titleStatus === 1 ? "操作审批(同意)" : "操作审批(拒绝)"}成功`)
            } else {
                message.error(`${titleStatus === 1 ? "操作审批(同意)" : "操作审批(拒绝)"}失败`)
            }
        })
    }

    target.prototype.approvalCancel = function () {
        console.log(this.props)
        if (this.props.loading.effects["approvalList/update"]) {
            return
        }
        this.setState({ approvalVisible: false, textAreaValue: "" })
    }

    target.prototype.renderModal = function () {
        const { textAreaValue, approvalVisible } = this.state
        const approvalLoading = this.props.loading.effects["approvalList/update"]
        return (
            approvalVisible ?
                <Modal
                    maskClosable={false}
                    title="拒绝发放"
                    visible={approvalVisible}
                    onOk={() => this.update(approvalVisible, 2)}
                    onCancel={this.approvalCancel}
                    footer={[
                        <Button key="back" onClick={this.approvalCancel}>取消</Button>,
                        <Button key="submit" type="primary" loading={approvalLoading} onClick={() => this.update(approvalVisible, 2)}>拒绝</Button>,
                    ]}
                >
                    <div>
                        <div style={styles.divTitle}><span style={styles.colorRed}>*</span>请填写拒绝原因</div>
                        <Input.TextArea
                            placeholder="请填写拒绝原因"
                            disabled={approvalLoading}
                            value={textAreaValue}
                            autosize={{ minRows: 4, maxRows: 6 }}
                            onChange={this.textAreaChange}
                        />
                    </div>

                </Modal>
                : null
        )
    }


    target.prototype.textAreaChange = function (e) {
        let tar = e.target.value.replace(/(^\s*)|(\s*$)/g, "")
        if (tar.length > 200) {
            tar = tar.substr(0, 200)
        }
        this.setState({ textAreaValue: tar })
    }
}
