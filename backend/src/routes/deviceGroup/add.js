/**
 * 添加信息
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Button, Row, Col, Form, Pagination, Input, notification, Transfer } from 'antd';
import { Link } from 'dva/router';
const FormItem = Form.Item;
import { defaultData, add, list, detail, update } from '../../services/deviceGroup';
import { fetchHelper } from '../../utils/util';
import { isSuccess } from '../../configs/error';

const styles = {
    back: {
        marginLeft: '1em'
    },
    bv: {
        padding: '0 1em',
        textAlign: 'right',
        float: 'right'
    },
    hed: {
        borderBottom: '1px solid #eee',
        paddingBottom: '20px'
    },
    form: {
        padding: '40px 20px 15px 40px'
	},
	footer: {
		padding: '6px 0'
	},
	item: {
		display: 'inline-flex',
		width: '308px',
		justifyContent: 'space-between'
	}
};

class AddGroup extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            data: [],
			selectedKeys: [],
			detailList: [],
			selectList: [], // 勾选的设备
			name: '',
			total: 0,
			current: 1,
			size: 20
        };
    }

    componentWillMount() {
        const { params: { id } } = this.props;
        if (id !== 'add') this.getDetail(id);
        else this.getList();
    }
    // 获取全部设备列表
    getList = async () => {
        const { detailList, selectList, size, current } = this.state;
        const res = await list({ size, current });
        if (isSuccess(res)) {
            let dvList = res.data.records;
            dvList = dvList.concat(detailList).concat(selectList);
            dvList.forEach((v) => v.key = v.sno);
            this.setState({
				data: dvList,
				total: res.data.total
			});
        }
    }
    // 获取设备分组详情
    getDetail = async (id) => {
        const res = await detail(id);
        if (isSuccess(res)) {
            const { name, devicesInGroup, utime, ctime, ownerName } = res.data;
            const { setFieldsValue } = this.props.form;
            setFieldsValue({ name });
            this.setState({ name, detailList: devicesInGroup || [], utime, ctime, ownerName }, () => { this.getList(); }); // 在完全把获取到的数据加到state后再调getList
        }
    }
    save = () => {
		if (fetchHelper.fetching('groupAdd')) return;
		const { detailList, name } = this.state;
        if (!detailList.length) {
			this.setState({ alarm: true });
			return;
		}
        this.props.form.validateFields(async (err, values) => {
            if (!err && detailList.length) {
				const { params: { id } } = this.props;
				const targetKeys = detailList.map(d => d.sno);
                if (id !== 'add') { // 更新分组
					const res = await update({ name, deviceIds: targetKeys, id });
					fetchHelper.unfetching('groupAdd');
                    if (isSuccess(res)) {
						this.openNotificationWithIcon('success', '更新分组成功');
						history.back();
                    }
                } else { // 添加分组
					const res = await add({ name, deviceIds: targetKeys });
					fetchHelper.unfetching('groupAdd');
                    if (isSuccess(res)) {
						this.openNotificationWithIcon('success', '添加分组成功');
						history.back();
                    }
                }
            }
        });
    }
    inputChange = (e) => {
        this.setState({ name: e.target.value });
    }
    // 移动的时候触发
    handleChange = (nextTargetKeys, direction, moveKeys) => {
		const { detailList, data } = this.state;
		if (direction === 'right') { // 移入
			this.setState({
				detailList: detailList.concat(moveKeys.map(k => data.find(d => d.sno === k))),
				alarm: false
			});
		} else {
			this.setState({
				detailList: detailList.filter(d => nextTargetKeys.includes(d.sno))
			});
		}
    }
    // 勾选的时候触发
    handleSelectChange = (sourceSelectedKeys, targetSelectedKeys) => {
		const { data, detailList } = this.state;
		const selectedKeys = [...sourceSelectedKeys, ...targetSelectedKeys];
        this.setState({
			selectedKeys,
			selectList: data.filter(d => sourceSelectedKeys.includes(d.sno)).concat(detailList.filter(d => targetSelectedKeys.includes(d.sno)))
		});
    }

    openNotificationWithIcon = (type, msg) => {
        notification[type]({
            message: type === 'error' ? '保存失败' : msg,
            duration: 1
        });
	};

	renderFooter = (t) => {
		if (t.titleText === '已选设备列表') return null;
		const { total, current, size } = this.state;
		return (
			<div style={styles.footer}>
				<Pagination
					size="small"
					total={total}
					showQuickJumper
					pageSize={size}
					current={current}
					onChange={p => this.setState({ current: p }, this.getList)}
				/>
			</div>
		);
	}

	renderItem(item) {
		return (
			<div style={styles.item}>
				<div>{item.name}</div>
				<div>{item.sno}</div>
			</div>
		);
	}

    render() {
        const { detailList, selectedKeys, data, alarm, utime, ctime, total, ownerName } = this.state;
        const { getFieldDecorator } = this.props.form;
		const { params: { id } } = this.props;
        return (
            <div className="content-inner">
                <div style={styles.hed}>
                    <h2>
                        {id === 'add' ? '添加分组' : '分组详情'}
                        <div style={styles.bv}>
                            <Button style={styles.back} type="primary" onClick={this.save}>保存</Button>
                            <Link to="/device-group-controller">
                                <Button style={styles.back}>返回列表</Button>
                            </Link>
                        </div>
                    </h2>
                </div>
                <div style={styles.form}>
                    <Form>
                        <Row>
                            <Col span={8}>
                                <FormItem label="分组名称：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                    {getFieldDecorator('name', {
                                        rules: [
                                            { required: true, message: '请输入分组名称' },
                                            { pattern: /^[\u4E00-\u9FA5A-Za-z0-9]{1,40}$/gi, message: '最多输入40个字符（能填写中文、数字、英文字母）' }
                                        ],
                                    })(
                                        <Input placeholder="请输入分组名称" onChange={this.inputChange} />
                                        )}
                                </FormItem>
                            </Col>
                            {id === 'add' ? null : ([
								<Col span={8}>
									<FormItem label="当前归属：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
										<span>{ownerName}</span>
									</FormItem>
								</Col>,
                                <Col span={8}>
                                    <FormItem label="修改时间：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                        <span>{utime}</span>
                                    </FormItem>
                                </Col>,
                                <Col span={8}>
                                    <FormItem label="创建时间：" labelCol={{ span: 24 }} wrapperCol={{ span: 16 }} required>
                                        <span>{ctime}</span>
                                    </FormItem>
                                </Col>
                            ])}
                        </Row>
                        <Row>
                            <FormItem label="设备列表：" labelCol={{ span: 24 }} wrapperCol={{ span: 24 }} required>
                                <Transfer
                                    listStyle={{
                                        width: 380,
                                        height: 480,
                                    }}
                                    dataSource={data}
                                    titles={[`全部设备列表（总共${total}台）`, '已选设备列表']}
                                    operations={['移入', '移出']}
                                    targetKeys={detailList.map(d => d.sno)}
                                    selectedKeys={selectedKeys}
                                    onChange={this.handleChange}
                                    onSelectChange={this.handleSelectChange}
									render={this.renderItem}
									footer={this.renderFooter}
                                />
                                {alarm ? <div style={{ color: '#f04134', paddingLeft: '350px' }}>请选择设备</div> : null}
                            </FormItem>
                        </Row>
                    </Form>
                </div>
            </div>
        );
    }
}


export default Form.create()(AddGroup);
