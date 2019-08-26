
import React, { Component } from 'react';
import { api } from '../../services/miniAppAannouncement';
import Pc from '../../components/permissionControl';
import { browserHistory } from 'dva/router';
import AddModal from "./addModal";
import FillterComponent from "@/components/pages/FillterComponent"

export const styles = {
    topBtn: {
        textAlign: "right",
    },
};


export const options = [
    { name: '公告标题', value: 'title' },
    { name: '创建人', value: 'username' },
];

export const workStatus = [
    { name: '状态', value: '' },
    { name: '待发布', value: 3 },
    { name: '发布中', value: 1 },
    { name: '已失效', value: 2 },
    { name: '已过期', value: 4 },
    { name: '已下架', value: 5 },
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            key: 'title',
            agentFlag: true
        };
    }

    componentDidMount() {
        if (this.props.agentFlag != 10) {
            this.setState({
                agentFlag: this.props.agentFlag
            })
        }
    }

    render() {
        const { key, keyWord, dateRange, workStatusKey } = this.state;
        const { keys, exportTitle, tableDisplay, dispatch, loading } = this.props;
        // const isRelease = isReleaseVersion(tableDisplay, apiPath.queryUser);
        return (
            <div className="filterPageMain">
                <FillterComponent
                    searchInput={{
                        options,
                        key,
                    }}
                    searchDateRange={{}}
                    searchButtons={{ searchCallBack: this.props.query }}
                    workStatusList={[
                        {
                            key: "stat",
                            options: workStatus,
                            initKey: "",
                        },
                    ]}
                />
                <div style={styles.topBtn}>
                    <Pc url={api.addNotice}>
                        <AddModal dispatch={dispatch} ctrlType={1} loading={loading} />
                    </Pc>
                </div>

            </div>
        );
    }
}

Filter.propTypes = {

};

export default Filter;
