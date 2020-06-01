import React from 'react';
import PropTypes from 'prop-types';
import { Form, Input, Modal } from 'antd';

const FormItem = Form.Item;

const styles = {
    input: {
        marginBottom: 10
    }
};

const formItemLayout = {
    labelCol: {
        span: 6,
    },
    wrapperCol: {
        span: 14,
    },
    style: styles.input
};

const initState = {
    reason: {
        value: '',
        error: ''
    },
    barCode: {
        value: '',
        error: ''
    }
}

class MyModal extends React.Component {

    state = {
        ...initState
    }

    onOk = () => {
        if (!this.state.reason.value) {
            return this.setState({ reason: { error: '请输入禁仓原因' } });
        }
        if (!this.state.barCode.value) {
            return this.setState({ barCode: { error: '请输入电池条码' } });
        }
        const { reason: { value: reason }, barCode: { value: barCode } } = this.state
        this.props.onOk({ reason, barCode });
        this.onCancel()
    }

    changeReason = value => {
        this.state.reason = {
            value, error: value ? '' : 'error'
        }
        this.setState({ ...this.state });
    }
    changeBarcode = value => {
        this.state.barCode = {
            value, error: value ? '' : 'error'
        }
        this.setState({ ...this.state })
    }
    onCancel = () => {
        this.setState({ ...initState })
        this.props.handleCancel()
    }

    render() {
        const { visible } = this.props;
        const { reason: { error: reasonError }, barCode: { error: barCodeError } } = this.state
        return (
            <Modal
                title={'新增电池条码'}
                visible={visible}
                onOk={this.onOk}
                onCancel={this.onCancel}
            >
                <Form layout="vertical">
                    <FormItem label="电池条码" hasFeedback {...formItemLayout} required help={barCodeError} validateStatus={barCodeError ? 'error' : null}>
                        <Input style={styles.input} onChange={e => this.changeBarcode(e.target.value)} value={this.state.barCode.value} />
                    </FormItem>
                    <FormItem label="禁仓原因" hasFeedback {...formItemLayout} required help={reasonError} validateStatus={reasonError ? 'error' : null}>
                        <Input style={styles.input} onChange={e => this.changeReason(e.target.value)} value={this.state.reason.value} />
                    </FormItem>
                </Form>
            </Modal>
        );
    }
}

MyModal.propTypes = {
    data: PropTypes.object,
    onOk: PropTypes.func,
    handleCancel: PropTypes.func,
};

export default MyModal;
