import { TreeSelect } from 'antd';
import React from "react";
import PropTypes from 'prop-types'


const styles = {
    treeContainer: {
        width: "100%"
    },
    fullWH: {
        width: "100%",
        height: "100%"
    }
}

class CustomTreeSelectAll extends React.Component {

    onChange = (value, label, extra) => {
        const { changeTreeSelectValue } = this.props
        changeTreeSelectValue && changeTreeSelectValue(value)
    }

    render() {
        const { treeData, value = undefined, boxStyles, ...params } = this.props

        return (
            <div style={ boxStyles || styles.treeContainer }>
                <TreeSelect
                    style={ styles.fullWH }
                    value={ value }
                    showSearch
                    searchPlaceholder="输入文字筛选"
                    treeNodeFilterProp="title"
                    allowClear
                    treeData={ treeData }
                    placeholder="选择部门"
                    treeDefaultExpandAll
                    onChange={ this.onChange }
                    { ...params }
                />
            </div>
        );
    }
}

CustomTreeSelectAll.propTypes = {
    changeTreeSelectValue: PropTypes.func,
    treeData: PropTypes.object.isRequired,
    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
        PropTypes.array
    ])
}

export default CustomTreeSelectAll
