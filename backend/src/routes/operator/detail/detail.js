/**
 * 添加运营商
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, message } from 'antd';
import { update } from '../../../services/operator';
import { isSuccess } from '../../../configs/error';
import UserForm from '../../sysUser/form';
import BaseInfo from '../baseInfo';
import s from '../add.less';

class Detail extends Component {

	state = {
	}

	finish = async () => {
		const { data, history } = this.props;
		const baseData = this.base.getValue();
		let verified = true;
		this.base.validateFields((errors) => {
			if (errors) {
				verified = false;
				return;
			}
		});

		const userData = this.form.getValue();
		this.form.validateFields((errors) => {
			if (errors) {
				verified = false;
				return;
			}
		});
		baseData.account = userData;
		baseData.id = data.id;
		if (!verified) return;
		const res = await update(baseData);
		if (isSuccess(res)) {
			message.success('更新成功');
			history.push('/operatorList');
		}
	}


	render() {
		const { roles, data, operatorID } = this.props;
		const userDetail = data.account || { roleIds: [0] };
		return (
			<div>
				<div className={s.right}>
					<Button type="primary" onClick={this.finish}>保存</Button>
					<Button onClick={() => history.back()}>取消</Button>
				</div>
				<div>
					<h3>运营商信息</h3>
					<BaseInfo data={data} ref={d => this.base = d} switch={this.props.switch} />
				</div>
				<div>
					<h3>系统账号信息</h3>
					<UserForm
						item={userDetail}
						roles={roles}
						mode="wx"
						source="operator"
						operatorID={operatorID}
						ref={d => d ? this.form = d : null}
					/>
				</div>
			</div>
		);
	}
}

export default connect(
	({ operator, sysRole }) => ({ operator, roles: sysRole.list })
)(Detail);
